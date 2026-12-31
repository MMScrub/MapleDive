import {questions} from '../data.js'
import {deck} from '../engine.js'

const origin='https://mmscrub.github.io'
const bank=new Map(questions.map(q=>[q.id,q]))
const cors={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400','Vary':'Origin'}
const reply=status=>new Response(null,{status,headers:cors})
const utc=()=>new Date().toISOString().slice(0,10)

async function snapshot(db,today){
  // Only completed UTC days enter scoring. Never publish individual submissions.
  const {results}=await db.prepare(`SELECT question,answer,SUM(n) AS n FROM counts
    WHERE day>=date(?,'-90 days') AND day<? AND mode='daily'
    GROUP BY question,answer`).bind(today,today).all()
  const totals=new Map()
  for(const {question,answer,n} of results){
    const q=bank.get(question)
    if(!q?.answers.includes(answer))continue
    if(!totals.has(question))totals.set(question,Array(q.answers.length).fill(0))
    totals.get(question)[q.answers.indexOf(answer)]=n
  }
  const tiers={}
  for(const [id,counts] of totals){
    const n=counts.reduce((sum,v)=>sum+v,0)
    if(n<Math.max(100,5*counts.length))continue
    // Popularity relative to an even split so small and broad pools are comparable.
    tiers[id]=counts.map(count=>{
      const ratio=(count+1)*counts.length/(n+counts.length)
      return ratio>=2?1:ratio>=1?2:ratio>=.5?3:ratio>=.25?4:5
    })
  }
  return Response.json({day:today,tiers},{headers:{...cors,'Cache-Control':'public, max-age=300'}})
}
export default {
  async fetch(request,env,ctx){
    const source=request.headers.get('Origin')
    if(source!==origin&&!(request.method==='GET'&&source===null))return reply(403)
    const url=new URL(request.url),today=utc()
    if(request.method==='OPTIONS')return reply(204)
    if(request.method==='GET'&&url.pathname==='/v1/tiers'){
      const key=new Request(url.origin+'/v1/tiers/'+today)
      const cache=Reflect.get(globalThis,'caches')?.default
      const hit=await cache?.match(key)
      if(hit)return hit
      const result=await snapshot(env.DB,today)
      if(cache)ctx.waitUntil(cache.put(key,result.clone()))
      return result
    }
    if(request.method!=='POST'||url.pathname!=='/v1/vote')return reply(404)
    if(request.headers.get('Content-Type')!=='application/json'||Number(request.headers.get('Content-Length'))>512)return reply(400)
    const raw=await request.text()
    if(raw.length>512)return reply(413)
    let body
    try{body=JSON.parse(raw)}catch{return reply(400)}
    const {day,mode,question,answer,ticket}=body||{}
    const q=bank.get(question)
    if(day!==today||!['daily','practice'].includes(mode)||!q||
      !Number.isInteger(answer)||answer<0||answer>=q.answers.length||
      typeof ticket!=='string'||!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(ticket))return reply(400)
    if(mode==='daily'&&!deck(today).some(item=>item.id===question))return reply(400)
    await env.DB.prepare('INSERT INTO votes(day,mode,question,ticket,answer) VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING')
      .bind(day,mode,question,ticket,q.answers[answer]).run()
    return reply(204)
  },
  async scheduled(event,env){
    await env.DB.batch([
      env.DB.prepare("DELETE FROM votes WHERE day<date('now')"),
      env.DB.prepare("DELETE FROM counts WHERE day<date('now','-90 days')")
    ])
  }
}
