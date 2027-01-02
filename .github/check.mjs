import assert from 'node:assert/strict'
import {questions} from '../data.js'
import {savedQuestion,countdown,records,withFinish,deck, practiceDraw, roundTiers, judge, shareText, search, rounds, zoneAt, zones} from '../engine.js'

assert.ok(questions.length >= 144)
const widened=questions.filter(q=>q.previous?.answers.length<=11)
assert.equal(widened.length,20)
for(const q of [...widened,...questions.slice(132,144)])
  assert.ok(q.answers.length>=20&&q.answers.length<=30,q.id)
for(const q of questions.filter(q=>q.previous)){
  assert.notEqual(q.id,q.previous.id)
  assert.deepEqual(savedQuestion(q.previous.id),q.previous)
}
const ceilings={polearm:'The Gold Dragon',axe:'Chrono',blunt:'Gigantic Sledge',
  'one-sword':'Red Katana',lv70:'Redemption',paint:'Red Hinkel',spearman:'Redemption'}
for(const [key,name] of Object.entries(ceilings)){
  const q=questions.find(q=>q.id==='gear-'+key)
  assert.ok(q.prompt.includes('70')&&q.answers.includes(name),q.id)
}
for(const [id,yes,no] of [
  ['gear-midnight-look','Dark Manute','Blood Slain'],
  ['town-shopping','Cave Fairy Store','Henesys Hunting Ground I'],
  ['stock-budget','Fried Chicken','Orange Potion'],
  ['route-balrog','Sanctuary Entrance 4',"Drake's Meal Table"],
  ['build-buff','Magic Guard','Steal'],
  ['gear-assassin-kit','Meba','Black Scarab'],
  ['drops-early-classic','Leather Sandals','Leather Purse']
]){
  const q=questions.find(q=>q.id===id)
  assert.ok(judge(q,yes,[]).gain,yes)
  assert.ok(judge(q,no,[]).error,no)
}
assert.equal(new Set(questions.map(q=>q.prompt)).size,questions.length)
for(const q of questions){
  assert.ok(q.answers.length>=12,q.id)
  const prior=[]
  for(let i=0;i<rounds;i++){
    const tiers=roundTiers(q,prior)
    const choice=[...tiers].find(([,tier])=>tier===5)
    assert.ok(choice,q.id)
    assert.ok([...tiers.values()].filter(t=>t===5).length<=(q.answers.length>=40?2:1),q.id)
    assert.equal(tiers.size,q.answers.length-i)
    prior.push({name:choice[0]})
  }
  for(const tier of [3,5]){
    const count=[...roundTiers(q,[],()=>tier).values()].filter(t=>t===5).length
    assert.equal(count,tier===5&&q.answers.length>=40?2:1,q.id)
  }
}
assert.deepEqual(deck('2026-12-30').map(q=>q.legacy?.id||q.id),
  ['danger','npc-Kerning','skills-job-Assassin','materials-ore','magic-weapon'])
const lastSeen=new Map()
let priorPractice=[]
for(let i=0;i<365;i++){
  const seed=new Date(Date.UTC(2026,11,31+i)).toISOString().slice(0,10)
  const batch=deck(seed)
  assert.equal(batch.length,5)
  assert.deepEqual(batch,deck(seed,priorPractice))
  assert.ok(batch.filter(q=>q.id.startsWith('stock-')).length<=1)
  for(const {id} of batch){
    assert.ok(!lastSeen.has(id)||i-lastSeen.get(id)>=25,id)
    lastSeen.set(id,i)
  }
  const practice=deck(String(i),priorPractice)
  assert.equal(practice.length,5)
  assert.ok(practice.every(q=>!priorPractice.includes(q)))
  priorPractice=practice
}
assert.equal(lastSeen.size,questions.length)
let history=[],lastBatch=[]
const practiced=new Set()
for(let i=0;i<365;i++){
  const next=practiceDraw(String(i),JSON.parse(JSON.stringify(history)))
  assert.equal(next.batch.length,5)
  for(const q of next.batch){
    assert.ok(!lastBatch.includes(q))
    if(i<25)assert.ok(!practiced.has(q.id))
    practiced.add(q.id)
  }
  if(i===31)assert.equal(practiced.size,questions.length)
  lastBatch=next.batch
  history=next.history
}
console.log('Daily coverage and back-to-back Practice variety passed')
assert.ok(questions.every(q=>!/niadb|\btags?\b/i.test(q.prompt)))
const scrolls=questions.find(q=>q.id==='drops-scroll-wide')
const suggestions=search('scroll').map(h=>h.entry.name)
for(const name of scrolls.legacy.answers)assert.ok(suggestions.includes(name),name)
assert.equal(judge(scrolls,'GMA 60%',[]).name,'Gloves Magic Attack Scroll: Intermediate')
assert.equal(judge(scrolls,'GMA 10%',[]).name,'Gloves Magic Attack Scroll: Greater')
assert.equal(new Set(questions.map(q=>q.id)).size, questions.length)
for (const q of questions) {
  assert.ok(q.id && q.prompt)
  const names = new Set(q.answers)
  assert.ok(names.size >= 10, q.id)
  if(q.id.endsWith("-wide"))assert.ok(q.legacy.answers.every(name=>names.has(name)),q.id)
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
const seen=new Set()
for(let i=0;i<1000;i++){
  const qs=deck(String(i))
  for(const q of qs)seen.add(q.id)
  assert.equal(new Set(qs.map(q=>q.id)).size,rounds)
  assert.ok(qs.every(q=>q.answers.length>=rounds))
}
assert.equal(seen.size,questions.length)
for(const [id,yes,no] of [
  ['stock-pan','Blue Jeans Shorts','Work Gloves'],
  ['gear-midnight','Dark Slain','Blood Slain'],
  ['stock-beach','Watermelon','Subi'],
  ['stock-specialty','Magic Potion','Red Potion'],
  ['build-path-page','Rush','Rage'],
  ['hunt-mixed','Fire Boar','Jr. Balrog'],
  ['gear-stars','Ilbi','Meba'],
  ['gear-dagger','Reef Claw','Steel Guards'],
  ['gear-lv50','Cromi','Evil Wings'],
  ['gear-lv70','Doombringer','Cromi'],
  ['route-hene','HHG1','Ellinia'],
  ['route-forest','Tree Dungeon Forest Up North 9','The Burnt Land I'],
  ['stock-tulcus','Hat HP 100%','Wand Magic Attack 100%'],
  ['stock-moth','Claw 100%','Claw ATT 10%'],
  ['stock-moth','Scroll for Wand for Magic Attack 100%','GMA 60%'],
  ['stock-moth','Claw Attack 100%','Claw Attack 10%'],
  ['npc-island','Shanks','Mina'],
  ['quest',"Phil's Call",'Jake'],
  ['hunt-one-hit','Dark Stump','Bubbling'],
  ['hunt-tank','Wild Kargo','Sporewood'],
  ['hunt-xp','Myewood','Croco'],
  ['hunt-magic','Cold Eye','Fire Boar'],
  ['build-big','Heal','Teleport'],
  ['build-shared','Rush','Savage Blow'],
  ['build-small','Magic Guard','Magic Claw'],
  ['drops-early','Topwear HP 60%','GMA 60%'],
  ['drops-early','Overall DEF 60%','Return Scroll - Nearest Town'],
  ['drops-pig','Shoes Speed Scroll 60%','Claw Attack 10%'],
  ['field-undead','Shade','Malady'],
  ['field-ice','Cold Eye','Copper Drake'],
  ['field-poison','Green Mushroom','Fairy'],
  ['route-subway','Jr. Necki','Ligator'],
  ['route-passage','Decayed Tunnel 3','Ant Tunnel I'],
  ['skills-job-Ice-Lightning','Thunder Bolt','Fire Arrow'],
  ['stock-shared','Subi','Pizza'],
  ['stock-snacks','Cake','Red Potion'],
  ['materials-wand','Orange Mushroom Cap','Mithril Ore'],
  ['materials-wand','Screw','Emerald']
]){
  const q=questions.map(q=>q.legacy||q).find(q=>q.id===id)
  assert.ok(judge(q,yes,[]).gain,id)
  assert.ok(judge(q,no,[]).error,id)
}
const kerningPQ=questions.find(q=>q.id==='kpq-wide')
assert.equal(kerningPQ.answers.length,62)
assert.equal(judge(kerningPQ,'Mano Sack',[]).gain,1120)
const gems=['Lakelis Statue','Black Sack: Stumpy']
for(const name of gems)assert.equal(judge(kerningPQ,name,[]).gain,1400)
const usedGems=gems.map(name=>({name}))
const reserve=[...roundTiers(kerningPQ,usedGems)].find(([,tier])=>tier===5)[0]
assert.equal(judge(kerningPQ,reserve,usedGems).gain,1400)
assert.equal(judge(kerningPQ,'Jr. Necki',[]).gain,840)
for(const term of ['overall armor def','shoes speed scroll','overall armor INT 30%','overall armor INT 60%','overall armor INT 100%','overall armor INT scroll: intermediate'])
  assert.ok(judge(scrolls,term,[]).error,term)
assert.equal(search('overall armor def').length,3)
assert.equal(judge(scrolls,'Overall Armor DEF 10%',[]).name,'Overall Armor DEF Scroll: Greater')
const intScroll='Overall Armor INT Scroll: Greater'
for(const term of ['overall armor int','overall int','OA INT','Overall INT 10%','overall armor itn','Scroll for Overall Armor for INT 10%']){
  assert.deepEqual(judge(kerningPQ,term,[]),judge(kerningPQ,intScroll,[]),term)
  assert.ok(judge(kerningPQ,term,[{name:intScroll}]).error)
}
for(const term of ['Overall Armor INT 60%','Overall Armor INT 100%','Overall Armor DEF 60%','King Slime Balloon','Overall Armor'])
  assert.ok(judge(kerningPQ,term,[]).error,term)
for(const term of ['KPQ Box','Squishy Shoes','Lakelis Statue','Iron Ore','Blue Potion (Alt)','Brown Bamboo Hat','Earring DEX 60%','King Slime'])
  assert.ok(judge(kerningPQ,term,[]).gain,term)
assert.equal(judge(scrolls,'overall int 10%',[]).name,intScroll)
const earrings=questions.find(q=>q.id==='gear-earring')
assert.equal(judge(earrings,'holy cross',[]).name,'Holy Cross Earrings')
assert.match(judge(earrings,'holy cross',[{name:'Holy Cross Earrings'}]).error,/Already used/)
assert.ok(judge(earrings,'blue',[]).error)
assert.ok(!search('sign').some(h=>h.entry.name==='Assassin'))
const broad=(id,name)=>assert.ok(judge(questions.find(q=>q.id===id+'-wide'),name,[]).gain,id)
const active=id=>questions.find(q=>q.id===id||q.previous?.id===id)
assert.ok(judge(active('npc-sleepywood'),'Sabitrama',[]).gain)
const ranged=savedQuestion('field-projectile-wide')
assert.ok(judge(ranged,'Red Drake',[]).gain)
assert.ok(judge(ranged,'Mushmom',[]).error)
assert.ok(judge(ranged,'King Slime',[]).error)
assert.ok(judge(ranged,'Taurospear',[]).gain)
for(const n of active('route-second').answers)
  assert.equal(judge(active('route-second'),n.replace(/ II$/,' 2'),[]).name,n)
assert.equal(new Set(questions.map(q=>q.answers.slice().sort().join('|'))).size,questions.length)
assert.ok(questions.every(q=>!q.deepPick||q.answers.includes(q.deepPick)))
broad('skills-job-Ice-Lightning','Magic Claw')
broad('stock-shared','Pizza')
assert.ok(judge(active('route-balrog'),'Sleepywood',[]).gain)
broad('stock-silver','Wooden Club')
broad('field-fire','Red Drake')
const finish=(stats,seed,gain,mode='daily',length=5)=>withFinish(stats,{mode,seed,log:Array.from({length},()=>({gain}))})
let stats={daily:{},practice:0}
stats=finish(stats,'2026-12-31',350)
stats=finish(stats,'2026-12-31',350)
stats=finish(stats,'2027-01-01',1400,'practice')
assert.deepEqual(records(stats,'2027-01-01'),{daily:1750,streak:1,practice:7000})
stats=finish(stats,'2027-01-01',595)
assert.equal(records(stats,'2027-01-01').streak,2)
assert.equal(records(stats,'2027-01-01').daily,2975)
assert.equal(finish(stats,'2027-01-02',0),stats)
assert.equal(finish(stats,'2027-01-02',350,'daily',4),stats)
assert.equal(records(stats,'2027-01-03').streak,0)
assert.equal(records(finish(stats,'2027-01-03',350),'2027-01-03').streak,1)
assert.equal(countdown(Date.parse('2026-12-31T23:59:59.900Z')),'00:00:01')
assert.equal(countdown(Date.parse('2027-01-01T00:00:00Z')),'24:00:00')
console.log('Autocomplete, expanded questions, bests and UTC streak checks passed')
const kerning=questions.find(q=>q.id==='npc-Kerning')
for(const spelling of ['Jake','Jkae','Jak','Jke'])assert.equal(judge(kerning,spelling,[]).name,'Jake')
assert.ok(judge(kerning,'Jkae',[{name:'Jake'}]).error)
assert.ok(judge(active('npc-Henesys'),'Jake',[]).error)
assert.equal(judge(questions[0],'Greeen Mushrom',[]).name,'Green Mushroom')
assert.deepEqual(daily.map(q=>q.legacy?.id||q.id),['victoria','npc-Kerning','skills-Magician','kpq','drops-early'])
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
// Frame 30 looks away from the viewer. No descending bend uses it.
assert.deepEqual([...poses].sort((a,b)=>a-b),[8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,31])
assert.deepEqual([840,848,854,860,866].map(m=>poseAt(routeAt(m),0,true)),[28,27,26,25,24])
assert.equal(atTime(journeyTime).depth,7000)
console.log('Full preview route and all moving poses passed')
await import('./animation.mjs')

// Check both the rendered facing and the tangent of every rounded turn.
let stairs=0,swims=0
const end=routeAt(7000).distance
for(let d=.25;d<end-.25;d+=.25){
  const p=atDistance(d),before=atDistance(d-.25)
  const dx=atDistance(d+.001).x-atDistance(d-.001).x
  if(Math.abs(dx)>1e-7)assert.equal(p.dir,Math.sign(dx),'heading at '+p.depth)
  if(before.dir===p.dir||p.mode==='climb')continue
  if(p.mode==='swim'){swims++;continue}
  const frames=[-21,-10,0,10,21].map(offset=>poseAt(atDistance(d+offset),0,true))
  assert.deepEqual(frames,p.dir===1?[28,27,26,25,24]:[24,25,26,27,28])
  stairs++
}
assert.deepEqual([stairs,swims],[11,2])
let stops=new Set([0])
for(let i=0;i<rounds;i++)stops=new Set([...stops].flatMap(d=>meters.map(m=>d+m)))
for(const depth of stops)assert.notEqual(routeAt(depth).mode,'drop')
for(const depth of [4795,6440,6720])assert.equal(routeAt(depth).mode,'walk')
assert.equal(routeAt(6460).mode,'drop')
console.log(stairs,'stair turns,',swims,'swim turns and',stops.size,'possible stops passed')

// Check rendered facing against travel over a complete cycle of every school.
const {shoals,swim}=await import('../world.js')
for(const school of shoals){
  const directions=school[6].map(()=>new Set())
  let last=[]
  for(let step=0;step<=360;step++){
    const positions=[]
    const ctx={save(){},restore(){},drawImage(){},
      translate(x){positions.push(x)},
      scale(sx){
        const i=positions.length-1
        const dx=positions[i]-last[i]
        if(!dx)return
        assert.equal(Math.sign(sx),Math.sign(dx),'fish heading at '+school[1]+' #'+i)
        directions[i].add(Math.sign(dx))
      }}
    swim(ctx,[],school,step*school[5]/360)
    last=positions
  }
  for(const seen of directions)assert.equal(seen.size,2)
}
console.log('All fish face forward in both directions')

const pick=tier=>({tier,gain:meters[tier],name:'secret'})
const dive={mode:'daily',seed:'2026-12-30',log:[5,4,3,3,0].map(pick)}
assert.equal(shareText(dive),['**🍁 MapleDive Daily #2**','🌊 **4,200 m — Aqua Road**','🟧 One in a Mesillion ×1','🟪 Hidden Street ×1','🟦 Adventurer ×2','⬛ Skipped ×1'].join('\n'))
assert.equal(shareText({mode:'practice',log:Array(5).fill(pick(0))}),'**🍁 MapleDive Practice**\n☁️ **0 m — Orbis**\n⬛ Skipped ×5')
assert.equal(shareText({...dive,seed:'2027-01-01',log:Array(5).fill(pick(5))}),'**🍁 MapleDive Daily #4**\n🌑 **7,000 m — Deep Sea Dungeon**\n🟧 One in a Mesillion ×5')
