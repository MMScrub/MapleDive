import {baselines,blendTiers} from './baselines.mjs'
import {questions} from '../data.js'
import {deck} from '../engine.js'

const origin='https://mmscrub.github.io'
const bank=new Map(questions.map(q=>[q.id,q]))
const cors={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400','Vary':'Origin'}
const reply=status=>new Response(null,{status,headers:cors})
const utc=()=>new Date().toISOString().slice(0,10)

// Only totals reachable in exactly five rounds (including skips) are accepted.
let scores=new Set([0])
for(let i=0;i<5;i++)scores=new Set([...scores].flatMap(n=>[0,350,595,840,1120,1400].map(g=>n+g)))
async function finishes(db,day){
  const {results}=await db.prepare('SELECT score,COUNT(*) AS n FROM finishes WHERE day=? GROUP BY score').bind(day).all()
  const depths=results.reduce((sum,r)=>sum+r.n,0)>=20?results:[]
  return Response.json({day,depths},{headers:{...cors,'Cache-Control':'no-store'}})
}
async function snapshot(db,today,comparison){
  // Only completed UTC days enter scoring. Never publish individual submissions.
  // The results comparison includes today, without changing the scoring window.
  const window=comparison?"day>=date(?,'-89 days') AND day<=?":"day>=date(?,'-90 days') AND day<?"
  const {results}=await db.prepare(`SELECT question,answer,SUM(n) AS n FROM counts
    WHERE ${window} AND mode='daily'
    GROUP BY question,answer`).bind(today,today).all()
  const totals=new Map()
  for(const {question,answer,n} of results){
    const q=bank.get(question)
    if(!q?.answers.includes(answer))continue
    if(!totals.has(question))totals.set(question,Array(q.answers.length).fill(0))
    totals.get(question)[q.answers.indexOf(answer)]=n
  }
  if(comparison){
    const shares={}
    for(const [id,counts] of totals){
      if(counts.reduce((sum,n)=>sum+n,0)>=20)shares[id]=counts
    }
    return Response.json({day:today,shares},{headers:{...cors,'Cache-Control':'public, max-age=60'}})
  }
  const tiers={}
  for(const [id,counts] of totals){
    const blended=blendTiers(baselines[id],counts)
    if(blended)tiers[id]=blended
  }
  return Response.json({day:today,model:'blended-v1',tiers},{headers:{...cors,'Cache-Control':'public, max-age=300'}})
}
export default {
  async fetch(request,env,ctx){
    const source=request.headers.get('Origin')
    if(source!==origin&&!(request.method==='GET'&&source===null))return reply(403)
    const url=new URL(request.url),today=utc()
    if(request.method==='OPTIONS')return reply(204)
    const finish=url.pathname==='/v1/finishes'
    if(finish&&request.method==='GET')return finishes(env.DB,today)
    const comparison=url.pathname==='/v1/shares'
    if(request.method==='GET'&&(comparison||url.pathname==='/v1/tiers')){
      const key=new Request(url.origin+url.pathname+'/blend1/'+today)
      const cache=Reflect.get(globalThis,'caches')?.default
      const hit=await cache?.match(key)
      if(hit)return hit
      const result=await snapshot(env.DB,today,comparison)
      if(cache)ctx.waitUntil(cache.put(key,result.clone()))
      return result
    }
    if(request.method!=='POST'||(!finish&&url.pathname!=='/v1/vote'))return reply(404)
    if(request.headers.get('Content-Type')!=='application/json'||Number(request.headers.get('Content-Length'))>512)return reply(400)
    const raw=await request.text()
    if(raw.length>512)return reply(413)
    let body
    try{body=JSON.parse(raw)}catch{return reply(400)}
    const {day,mode,question,answer,ticket}=body||{}
    const q=bank.get(question)
    if(typeof ticket!=='string'||!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(ticket))return reply(400)
    if(finish){
      if(day!==today||!scores.has(body.score))return reply(400)
      await env.DB.prepare('INSERT INTO finishes(day,ticket,score) VALUES(?,?,?) ON CONFLICT DO NOTHING')
        .bind(day,ticket,body.score).run()
      return finishes(env.DB,today)
    }
    if(day!==today||!['daily','practice'].includes(mode)||!q||
      !Number.isInteger(answer)||answer<0||answer>=q.answers.length)return reply(400)
    if(mode==='daily'&&!deck(today).some(item=>item.id===question))return reply(400)
    await env.DB.prepare('INSERT INTO votes(day,mode,question,ticket,answer) VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING')
      .bind(day,mode,question,ticket,q.answers[answer]).run()
    return reply(204)
  },
  async scheduled(event,env){
    await env.DB.batch([
      env.DB.prepare("DELETE FROM finishes WHERE day<date('now')"),
      env.DB.prepare("DELETE FROM votes WHERE day<date('now')"),
      env.DB.prepare("DELETE FROM counts WHERE day<date('now','-90 days')")
    ])
  }
}
