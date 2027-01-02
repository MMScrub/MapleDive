import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import worker from './worker.mjs'
import {baselines,blendTiers} from './baselines.mjs'
import {day,deck,ranks} from '../engine.js'
import {questions} from '../data.js'
import {rate,hasStats,matchShare} from '../tracking.js'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'))
const DB={prepare(sql){
  const stmt=db.prepare(sql)
  return {bind(...args){return {run:()=>stmt.run(...args),all:()=>({results:stmt.all(...args)})}},run:()=>stmt.run()}
},batch(list){return list.map(s=>s.run())}}
const origin='https://mmscrub.github.io'
const request=(path,body,source=origin)=>worker.fetch(new Request('https://example.org/v1/'+path,{
  method:body?'POST':'GET',headers:{Origin:source,'Content-Type':'application/json'},body:JSON.stringify(body)
}),{DB})
const today=day(),q=deck(today)[0]
const vote={day:today,mode:'daily',question:q.id,answer:0,ticket:crypto.randomUUID()}
for(const change of [{answer:-1},{answer:1.2},{answer:q.answers.length},{mode:'dev'},{ticket:''},{day:'2001-01-01'},
  {question:questions.find(c=>!deck(today).some(d=>d.id===c.id)).id}]){
  assert.equal((await request('vote',{...vote,...change})).status,400)
}
assert.equal((await request('vote',vote,'https://example.org')).status,403)
for(const mode of ['daily','practice'])for(const answer of [0,1]){
  assert.equal((await request('vote',{...vote,mode,answer})).status,204)
}
const rows=db.prepare('SELECT * FROM counts').all()
assert.equal(rows.length,2)
assert.ok(rows.every(r=>r.n===1&&r.answer===q.answers[0]))
const snapshot=async()=> (await (await request('tiers')).json()).tiers
assert.equal((await (await request('tiers')).json()).model,'blended-v1')
assert.deepEqual(await snapshot(),{})
const seed=db.prepare("INSERT INTO counts VALUES(date('now','-1 day'),?,?,?,?)")
seed.run('practice',q.id,q.answers[1],1000)
assert.equal(blendTiers([5,4],[9,0]),null)
const shares=async()=> (await (await request('shares')).json()).shares
const other=questions.find(item=>item.id!==q.id)
const put=db.prepare("INSERT INTO counts VALUES(date('now',?),?,?,?,?)")
put.run('-90 days','daily',other.id,other.answers[0],400)
put.run('0 days','practice',other.id,other.answers[1],400)
put.run('-89 days','daily',other.id,other.answers[0],18)
put.run('0 days','daily',other.id,other.answers[1],1)
assert.deepEqual(await shares(),{})
put.run('0 days','daily',other.id,other.answers[2],1)
const comparison=await shares()
assert.deepEqual(comparison[other.id].slice(0,3),[18,1,1])
const rare=matchShare(comparison,other,other.answers[1])
assert.equal(rare.rank,'Top 10%')
assert.equal(rare.label,'5%')
assert.equal(rare.rarer,90)
assert.equal(matchShare(comparison,other,other.answers[0]).rank,'Most common')
assert.equal(matchShare(comparison,other,other.answers[3]).rank,'Unpicked')
assert.equal(matchShare(comparison,other,null),null)
for(const n of [17,-1,1.1,NaN]){
  assert.equal(matchShare({[other.id]:[n,...comparison[other.id].slice(1)]},other,other.answers[1]),null)
}
assert.equal(matchShare({[other.id]:[20]},other,other.answers[0]),null)
db.prepare('DELETE FROM counts WHERE question=?').run(other.id)
console.log('Verified 20-pick boundary, ties, skips, window, Practice exclusion and malformed counts')
const base=[3,4,5,...Array(15).fill(2)]
assert.deepEqual(blendTiers(base,[5,3,1,...Array(6).fill(1),...Array(9).fill(0)]),
  [2,3,5,...Array(15).fill(2)])
assert.equal(blendTiers([5,...base],[15,...base.map(()=>0)])[0],4)
assert.equal(blendTiers([5,...base],[1000,...base.map(()=>0)])[0],2)
assert.equal(blendTiers([1,...base],[0,1000,...base.slice(1).map(()=>0)])[0],4)
for(const offset of ['0 days','-91 days']){
  db.prepare("INSERT INTO counts VALUES(date('now',?),?,?,?,?)").run(offset,'daily',q.id,q.answers[2],500)
}
seed.run('daily',q.id,q.answers[0],9)
assert.deepEqual(await snapshot(),{})
seed.run('daily',q.id,q.answers[1],6)
const tiers=await snapshot()
assert.ok(hasStats(tiers,q))
const expected=blendTiers(baselines[q.id],q.answers.map((_,i)=>[9,6][i]||0))
assert.deepEqual(tiers[q.id],expected)
assert.equal(rate(tiers,q,{name:q.answers[2]}),baselines[q.id][2])
assert.equal(rate({},q,{tier:4}),4)
const shop=questions.find(q=>q.id==='stock-flora')
const deep={name:shop.deepPick,tier:4}
assert.equal(rate({},shop,deep),5)
assert.equal(rate({[shop.id]:shop.answers.map(()=>2)},shop,deep),2)
assert.equal(ranks[3],'Adventurer')
db.exec("UPDATE votes SET day=date('now','-1 day')")
await worker.scheduled(null,{DB})
assert.equal(db.prepare('SELECT count(*) AS n FROM votes').get().n,0)
assert.deepEqual(await snapshot(),tiers)
console.log('Passed Worker validation, deduplication, Practice separation, UTC snapshots, retention and tier fallback')

// Wire the browser client to the real handler against ephemeral SQLite only.
// Exercise the client against a local mock even in a release with tracking off.
const client=readFileSync(new URL('../tracking.js',import.meta.url),'utf8')
  .replace("export const endpoint=''","export const endpoint='https://example.org'")
  .replace('./engine.js?v=064',new URL('../engine.js',import.meta.url).href)
const {record,endpoint,toggleTracking,getTiers,getShares}=await import('data:text/javascript;base64,'+Buffer.from(client).toString('base64'))
const storage=new Map(),pending=[]
globalThis.localStorage={getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)}
globalThis.fetch=(url,options)=>{
  assert.ok(url.startsWith(endpoint+'/v1/'))
  const req=new Request(url,options)
  req.headers.set('Origin',origin)
  const response=worker.fetch(req,{DB})
  pending.push(response)
  return response
}
assert.deepEqual(await getTiers(today),tiers)
record('daily',today,q,q.answers[0])
record('daily',today,q,q.answers[1])
toggleTracking()
record('practice',today,q,q.answers[0])
assert.equal(pending.length,3)
assert.deepEqual((await Promise.all(pending)).map(r=>r.status),[200,204,204])
assert.equal(db.prepare('SELECT count(*) AS n FROM votes').get().n,1)
assert.deepEqual(await getShares(),await shares())
console.log('Passed client submission, repeat, opt-out and snapshot integration')

// Check the exact single-module file used by the dashboard, not only source imports.
const {execFileSync}=await import('node:child_process')
const {fileURLToPath}=await import('node:url')
const generated=execFileSync(process.execPath,[fileURLToPath(new URL('./bundle.mjs',import.meta.url))],{encoding:'utf8'})
assert.ok(generated===readFileSync(new URL('./dashboard.mjs',import.meta.url),'utf8'),'Regenerate the Cloudflare dashboard module')
const bundled=await import('data:text/javascript;base64,'+Buffer.from(generated+'\nexport {deck,questions}').toString('base64'))
assert.deepEqual((await (await bundled.default.fetch(new Request('https://example.org/v1/tiers'),{DB})).json()).tiers,tiers)
assert.deepEqual(bundled.questions,questions.map(({id,answers,legacy})=>legacy?{id,answers,legacy:{id:legacy.id}}:{id,answers}))
for(let i=0;i<368;i++){
  const date=new Date(Date.UTC(2026,11,29+i)).toISOString().slice(0,10)
  assert.deepEqual(bundled.deck(date).map(q=>q.id),deck(date).map(q=>q.id))
}
console.log('Verified dashboard catalog and 368 daily decks')

const {chartModel,distribution}=await import('../chart.js')
const finish=(score,ticket=crypto.randomUUID())=>request('finishes',{score,day:today,ticket})
for(const bad of [1,35,1399,7001,-350,1.5,'7000'])assert.equal((await finish(bad)).status,400)
assert.equal((await finish(350,'bad')).status,400)
const first=crypto.randomUUID()
await finish(0,first)
await finish(7000,first)
for(let i=0;i<18;i++)await finish(350)
assert.deepEqual((await (await request('finishes')).json()).depths,[])
const report=(await (await finish(7000)).json()).depths
assert.equal(distribution(report,350).percent,5)
assert.equal(distribution(report,7000).percent,95)
assert.equal(distribution(report,0).percent,0)
assert.equal(distribution([{score:350,n:19}],350),null)
assert.equal(distribution([{score:350,n:20},{score:350,n:10}],7000),null)
assert.equal(distribution([{score:350,n:-1}],7000),null)
const themes=new Set()
for(const [zone,gains] of [[0,[0,0,0,0,0]],[1,[350,0,0,0,0]],[2,Array(5).fill(350)],[3,Array(5).fill(840)],[4,[1120,1120,1400,1400,1400]],[4,Array(5).fill(1400)]]){
  for(const rows of [[],report]){
    const m=chartModel({gains,zone,rows})
    themes.add(m.crop)
    if(!rows.length){
      assert.equal(m.y,undefined)
      assert.equal(m.caption,undefined)
      continue
    }
    for(let i=0;i<=100;i++)assert.ok(m.y(i/100)>=102&&m.y(i/100)<=174)
    assert.equal(m.end,gains.reduce((a,b)=>a+b,0)/7000)
  }
}
assert.equal(themes.size,6)
db.exec("UPDATE finishes SET day=date('now','-1 day')")
await worker.scheduled(null,{DB})
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM finishes').get().n,0)
const {dailyDepths}=await import('../tracking.js')
await dailyDepths(today,350)
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM finishes').get().n,0)
toggleTracking()
await dailyDepths(today,350)
await dailyDepths(today,7000)
assert.equal(db.prepare('SELECT SUM(score) AS n FROM finishes').get().n,350)
console.log('Verified score validation, deduplication, 20 finishes, tied depths, UTC cleanup, opt-out and six chart themes')
