import assert from 'node:assert/strict'
import {questions} from '../data.js'
import {deck, judge, rounds, zoneAt, zones} from '../engine.js'

assert.ok(questions.length >= 20)
assert.equal(new Set(questions.map(q=>q.id)).size, questions.length)
for (const q of questions) {
  assert.ok(q.id && q.prompt)
  const names = new Set(q.answers)
  assert.ok(names.size >= rounds, q.id)
  for (const name of names) {
    const answer = judge(q, name, [])
    assert.equal(answer.name, name, q.id + ' / ' + name)
    assert.ok(answer.gain > 0 && answer.gain <= 1400)
    assert.ok(judge(q, name, [answer]).error)
  }
}
const daily = deck('2026-12-29')
assert.equal(new Set(daily.map(q=>q.id)).size, rounds)
assert.deepEqual(daily, deck('2026-12-29'))
assert.equal(zones[zoneAt(3000)], 'Aqua Road')
console.log('Passed', questions.length, 'question checks')
assert.equal(judge(questions.find(q=>q.id==='victoria'),'Copper Drkae',[]).name,'Copper Drake')
assert.ok(judge(questions[0],'ZZZZZ',[]).error)
for(let i=0;i<1000;i++){
  const qs=deck(String(i))
  assert.equal(new Set(qs.map(q=>q.id)).size,rounds)
  assert.ok(qs.every(q=>q.answers.length>=rounds))
}
const kerning=questions.find(q=>q.id==='npc-Kerning')
for(const spelling of ['Jake','Jkae','Jak','Jke'])assert.equal(judge(kerning,spelling,[]).name,'Jake')
assert.ok(judge(kerning,'Jkae',[{name:'Jake'}]).error)
assert.ok(judge(questions.find(q=>q.id==='npc-Henesys'),'Jake',[]).error)
assert.equal(judge(questions[0],'Greeen Mushrom',[]).name,'Green Mushroom')
assert.deepEqual(daily.map(q=>q.id),['victoria','npc-Kerning','skills-Magician','kpq','drops-early'])
const {entries}=await import('../data.js')
for(const e of entries){
  for(const alias of e.aliases||[]){
    const q=questions.find(q=>q.answers.includes(e.name))
    if(q)assert.equal(judge(q,alias,[]).name,e.name,alias)
  }
}
const {routeAt,atDistance}=await import('../world.js')
const {floors,meters}=await import('../engine.js')
assert.equal(rounds*meters.at(-1),7000)
assert.deepEqual(floors.map(zoneAt),[0,1,2,3,4])
let distance=-1
for(let depth=0;depth<=7000;depth++){
  const p=routeAt(depth)
  assert.ok(p.distance>distance && p.x>=0 && p.x<724 && p.y>0 && p.y<2172)
  assert.ok(Math.abs(atDistance(p.distance).depth-depth)<1e-7)
  distance=p.distance
}
assert.equal(routeAt(385).mode,'climb')
assert.equal(routeAt(545).mode,'rear')
assert.equal(routeAt(960).mode,'inner')
assert.equal(routeAt(7000).x,421)
assert.deepEqual([routeAt(350).x,routeAt(430).x,routeAt(430).y],[257,257,581])
assert.equal(routeAt(595).y,581)
assert.equal(routeAt(945).mode,'inner')
assert.equal(routeAt(7000).y,2035)
const {atTime,journeyTime,poseAt}=await import('../world.js')
const poses=new Set()
let previous=atTime(0)
for(let ms=0;ms<journeyTime;ms+=1000/60){
  const now=atTime(ms)
  assert.ok(now.depth>=previous.depth)
  assert.ok(Math.hypot(now.x-previous.x,now.y-previous.y)<3)
  assert.ok(Math.abs(routeAt(now.depth).ms-ms)<1e-6)
  poses.add(poseAt(now,ms,true))
  previous=now
}
for(let frame=8;frame<32;frame++)assert.ok(poses.has(frame),'missing pose '+frame)
assert.equal(atTime(journeyTime).depth,7000)
console.log('Full preview route and all moving poses passed')
await import('./animation.mjs')
