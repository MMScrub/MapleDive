import {mountChart} from './chart.js'
import {watchUpdates} from './updates.js?v=067'
import {endpoint,enabled,toggleTracking,getTiers,getShares,dailyDepths,matchShare,hasStats,rate,record} from './tracking.js?v=064'
import {savedQuestion,records,withFinish,countdown,deck,practiceDraw,roundTiers,judge,search,day,rounds,zoneAt,floors,zones,ranks,meters,shareText} from './engine.js?v=064'
import {mountWorld,routeAt,atTime,victoryDuration} from './world.js?v=065'
import {paintLogo} from './sprites.js?v=054'

const $=selector=>document.querySelector(selector)
const input=$('#answer'), choices=$('#choices'), modal=$('dialog')
const daily=$('#daily'), practice=$('#practice')
const render=mountWorld($('#world'))
const chart=mountChart($('#depthChart'))
const hero=$('#hero'),toast=$('#toast')
paintLogo($('#logo'))
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let run,cache,depth=0,busy=false,highlight=-1,frame=0,animation
// Scenery has its own clock. Pausing it never stops the player's trip.
const sceneryKey='mapledive:scenery'
let sceneryOn=true,sceneryTime=0,lastFrame
try{sceneryOn=localStorage.getItem(sceneryKey)!=='paused'}catch{}
function drawWorld(t,animation){
  render(depth,t,reduce.matches,animation,sceneryTime)
}
const sum=()=>run.log.reduce((a,r)=>a+r.gain,0)
let snapshotDay=day()
let tiers=await getTiers(snapshotDay)
const score=(q,e)=>rate(run.tiers,q,e)
function scoringLabel(){
  const n=run.questions.filter(q=>hasStats(run.tiers,q)).length
  return !n?'Provisional scoring':n===rounds?'Blended scoring':'Mixed scoring'
}
const storeKey='mapledive:01'
const statsKey='mapledive:records:1'
let stats={daily:{},practice:0}
function readStats(){
  try{
    const saved=JSON.parse(localStorage.getItem(statsKey))
    if(!saved)return
    for(const [date,n] of Object.entries(saved.daily||{})){
      if(/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isInteger(n)&&n>0&&n<=7000)
        stats.daily[date]=Math.max(n,stats.daily[date]||0)
    }
    if(Number.isInteger(saved.practice)&&saved.practice<=7000)stats.practice=Math.max(stats.practice,saved.practice)
  }catch{}
}
function remember(finished){
  readStats()
  stats=withFinish(stats,finished)
  try{localStorage.setItem(statsKey,JSON.stringify(stats))}catch{}
}
// The previous release kept only the most recent Daily. Recover that one
// completed day if possible, without inventing any earlier streak history.
readStats()
try{
  const saved=JSON.parse(localStorage.getItem(storeKey))
  if(saved?.date<day()&&/^\d{4}-\d{2}-\d{2}$/.test(saved.date)&&saved.log?.length===rounds)
    remember({mode:'daily',seed:saved.date,log:saved.log})
}catch{}
const ribbon=$('#records')
let shownSecond=-1,shownDay=''
function updateRecords(){
  const best=records(stats,day())
  $('#streak').textContent=best.streak+' day'+(best.streak===1?'':'s')
  const high=run.newRecord&&sum()===best[run.mode]
  $('#best').dataset.record=String(!!high)
  $('#bestLabel').textContent=(high?'New ':'')+(run.mode==='daily'?'Daily best':'Practice best')
  $('#best').textContent=best[run.mode]?distanceLabel(best[run.mode]):'—'
}
function updateClock(){
  const now=Date.now(),second=Math.floor(now/1000)
  if(second===shownSecond)return
  shownSecond=second
  const today=day()
  if(shownDay!==today){
    shownDay=today
    readStats()
    updateRecords()
  }
  const fresh=run.mode==='daily'&&run.seed!==today
  $('#untilReset').textContent=fresh?'Ready!':countdown(now)
  daily.textContent=fresh?'New Daily':'Daily'
}
function save(){
  if(run.log.length===rounds){
    readStats()
    const previous=records(stats,day())[run.mode]
    run.newRecord=previous>0&&sum()>previous
    remember(run)
  }
  if(run.mode!=='daily')return
  cache=run
  try{localStorage.setItem(storeKey,JSON.stringify({date:run.seed,ids:run.questions.map(q=>q.id),archived:run.questions.map(q=>!!q.archived),log:run.log,tiers:run.tiers}))}catch{}
}
const practiceKey='mapledive:practice-pool'
let historyIds=[]
try{
  const saved=JSON.parse(localStorage.getItem(practiceKey))
  if(Array.isArray(saved))historyIds=saved.filter(id=>typeof id==='string').slice(-200)
}catch{}
function drawPractice(seed){
  const next=practiceDraw(seed,historyIds)
  historyIds=next.history
  try{localStorage.setItem(practiceKey,JSON.stringify(historyIds))}catch{}
  return next.batch
}
function start(mode){
  if(busy)return
  const isDaily=mode==='daily', seed=isDaily?day():String(Math.random())
  if(run?.mode===mode&&run.seed===seed)return
  if(run&&applyUpdate(mode))return
  const questions=isDaily?deck(seed):drawPractice(seed)
  const frozen=Object.fromEntries(questions.filter(q=>snapshotDay===day()&&hasStats(tiers,q)).map(q=>[q.id,tiers[q.id]]))
  run={seed,mode,questions,tiers:frozen,log:[]}
  if(isDaily){
    if(cache?.seed===seed)run=cache
    else try{
      const saved=JSON.parse(localStorage.getItem(storeKey))
      if(saved?.date===seed&&saved.log?.length)run.tiers=saved.tiers||{}
      if(saved?.date===seed)for(const r of saved.log.slice(0,rounds)){
        const i=run.log.length
        const q=run.questions[i]
        // Preserve the exact question and scoring of already answered rounds.
        run.questions[i]=saved.ids?(savedQuestion(saved.ids[i])??q):(q.legacy??q)
        if(!saved.ids||saved.archived?.[i])run.questions[i]={...run.questions[i],archived:true}
        const result=r.name?judge(run.questions[i],r.name,run.log,score):pass()
        if(result.error)break
        run.log.push(result)
      }
    }catch{}
  }
  if(isDaily&&run.log.length===rounds)remember(run)
  shownSecond=-1
  updateClock()
  daily.setAttribute('aria-pressed',isDaily)
  practice.setAttribute('aria-pressed',!isDaily)
  depth=sum()
  updateDepth()
  refresh()
}
function updateDepth(){
  const zone=zoneAt(depth)
  $('#biome').textContent=zones[zone]
  $('#depth').textContent=Math.floor(depth)+' m'
  const rail=$('#rail')
  if(rail.dataset.zone!==String(zone)){
    rail.dataset.zone=zone
    rail.innerHTML=zones.map((z,i)=>'<span title="'+z+'" class="'+(i===zone?'current':i<zone?'passed':'')+'"></span>').join('')
  }
}
function tick(t){
  if(!document.hidden)updateClock()
  if(sceneryOn&&!document.hidden&&lastFrame!=null){
    sceneryTime+=Math.min(64,t-lastFrame)*(reduce.matches ? 0.5 : 1)
  }
  lastFrame=t
  if(!document.hidden&&!$('#results').hidden)chart.tick()
  if(animation){
    const a=animation
    // Never consume the route behind a loading screen, a dialog or a hidden tab.
    const dt=Math.min(50,Math.max(0,t-a.last))
    a.last=t
    if(!document.hidden&&!modal.open&&render.ready()){
      a.elapsed+=dt
      const p=Math.max(0,Math.min(1,a.elapsed/a.duration))
      const ramp=x=>x*x/.24
      const eased=(p<.12?ramp(p):p>.88?.88-ramp(1-p):p-.06)/.88
      const point=atTime(a.start+(a.end-a.start)*eased)
      depth=p===1?a.to:point.depth
      a.moving=p>0&&p<1&&a.gain>0
      a.snap=a.elapsed<=-a.windup+dt
      if(a.gain)reward(a,point,p)
      updateDepth()
      drawWorld(t,a)
      if(a.elapsed>=a.duration+a.pause){
        animation=null
        document.body.classList.remove('travel')
        toast.replaceChildren()
        delete toast.dataset.phase
        a.finish()
      }
    }else if(!render.ready()&&t-a.began>12000){
      toast.textContent='Artwork failed to load. Refresh to retry.'
    }
  }else if(!document.hidden&&t-frame>(sceneryOn?32:200)){
    drawWorld(t,null)
    frame=t
  }
  requestAnimationFrame(tick)
}
const colors=['#fff2dd','#fff7e3','#88ff9c','#71daff','#e5a0ff','#ffbd48']
function travel({tier,gain,name},finish){
  const start=routeAt(depth).ms,end=routeAt(depth+gain).ms
  const windup=gain?240+tier*65:0
  const now=performance.now()
  const label=document.createElement('b'),detail=document.createElement('span')
  const meter=document.createElement('div')
  meter.className='charge'
  for(let i=1;i<=5;i++)meter.append(document.createElement('span'))
  label.textContent=gain?name:'Skipped'
  detail.textContent='Correct!'
  toast.replaceChildren(label)
  if(gain)toast.append(detail,meter)
  document.body.style.setProperty('--reward',colors[1])
  document.body.classList.add('travel')
  // Reduced motion suppresses flourishes, never the character's trip.
  const duration=gain?Math.max(1650+tier*150,(end-start)*.87+350):1
  const celebrate=depth+gain===7000&&!reduce.matches
  animation={start,end,from:depth,to:depth+gain,last:now,began:now,elapsed:-windup,
    windup,duration,pause:celebrate?victoryDuration+400:gain?880+tier*120:620,finish,tier,gain,name,label,detail,meter,
    level:0,zone:zoneAt(depth),trail:[],color:colors[tier]}
  if(gain)cue('accept',tier)
}
function reward(a,p,progress){
  const level=Math.min(a.tier,1+Math.floor((a.elapsed+a.windup)/115))
  if(level>a.level){
    a.level=level
    document.body.style.setProperty('--reward',colors[level])
    for(let i=0;i<level;i++)a.meter.children[i].style.background=colors[i+1]
    if(level>1)cue('charge',level)
  }
  if(a.moving){
    if(!a.launched){
      a.launched=true
      a.label.textContent=ranks[a.tier]+'!'
      toast.dataset.phase='run'
      cue('launch',a.tier)
    }
    a.detail.textContent='+'+Math.floor(depth-a.from)+' / '+a.gain+' m'
    const stride=Math.floor(p.distance/(p.mode==='climb'?16:32))
    if(stride!==a.step&&a.elapsed-(a.tap??-200)>105){
      a.step=stride
      a.tap=a.elapsed
      cue(p.mode==='swim'?'bubble':p.mode==='climb'?'rung':'step',a.tier)
    }
    if(a.zone!==zoneAt(depth)){
      a.zone=zoneAt(depth)
      cue('zone',a.tier)
    }
  }
  if(progress===1&&a.to===7000)a.victoryMs=a.elapsed-a.duration
  if(progress===1&&!a.landed){
    a.landed=true
    toast.dataset.phase='land'
    a.label.textContent=ranks[a.tier]+'!  +'+a.gain+' m'
    a.detail.textContent=a.to===7000?'Portal reached!':a.name
    cue('land',a.tier)
  }
}
function note(error){
  $('#note').textContent=error||'Rarer answers take you deeper · '+(hasStats(run.tiers,run.questions[run.log.length]||{})?'Blended scoring':'Provisional scoring')
  $('#note').classList.toggle('bad',!!error)
}
function refresh(){
  const n=run.log.length,done=n===rounds
  $(done?'#finishRecords':'#playRecords').append(ribbon)
  updateRecords()
  $('#game').hidden=done
  $('#results').hidden=!done
  $('#hero').hidden=done
  input.value=''
  hideChoices()
  note()
  if(done)return results()
  $('#round').textContent='Round '+(n+1)+' / '+rounds
  $('#question').textContent=run.questions[n].prompt
  $('#gems').innerHTML=Array.from({length:rounds},(_,i)=>'<span class="'+(i===n?'active':i<n?(run.log[i].gain?'won':'pass'):'')+'"></span>').join('')
}
function hideChoices(){
  choices.hidden=true
  highlight=-1
  input.removeAttribute('aria-activedescendant')
  input.setAttribute('aria-expanded','false')
}
function select(button){
  input.value=button.textContent
  input.focus()
  hideChoices()
}
function suggest(){
  hideChoices()
  note()
  const matches=search(input.value)
  choices.replaceChildren()
  for(const {entry} of matches){
    const el=document.createElement('button')
    el.type='button'
    el.id='choice'+choices.childElementCount
    el.setAttribute('role','option')
    el.tabIndex=-1
    el.textContent=entry.name
    el.onpointerdown=e=>e.preventDefault()
    el.onclick=()=>select(el)
    choices.append(el)
  }
  choices.hidden=!matches.length
  if(matches.length)choices.firstElementChild.dataset.top='true'
  input.setAttribute('aria-expanded',!choices.hidden)
}
input.oninput=suggest
input.onblur=hideChoices
input.onkeydown=e=>{
  if(choices.hidden||e.isComposing)return
  if(e.key==='Escape')hideChoices()
  if(e.key==='Tab'&&!e.shiftKey){
    e.preventDefault()
    select(choices.firstElementChild)
    return
  }
  if(e.key==='Enter'&&highlight>=0){
    e.preventDefault()
    select(choices.children[highlight])
    submit(false)
    return
  }
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  const n=choices.childElementCount
  highlight=highlight<0?(e.key==='ArrowDown'?0:n-1):(highlight+(e.key==='ArrowDown'?1:-1)+n)%n
  Array.from(choices.children).forEach((b,i)=>b.setAttribute('aria-selected',i===highlight))
  input.setAttribute('aria-activedescendant','choice'+highlight)
  choices.children[highlight].scrollIntoView({block:'nearest'})
}
const pass=()=>({tier:0,gain:0,name:''})
function submit(skip){
  if(busy||run.log.length>=rounds)return
  const result=skip?pass():judge(run.questions[run.log.length],input.value,run.log,score)
  hideChoices()
  if(result.error){note(result.error);input.focus();return}
  busy=true
  input.blur()
  input.disabled=true
  if(!skip)record(run.mode,run.mode==='daily'?run.seed:day(),run.questions[run.log.length],result.name)
  run.log.push(result)
  if(run.mode==='daily'&&run.log.length===rounds)run.finishRequest=dailyDepths(run.seed,sum())
  save()
  if(!skip)input.value=result.name
  travel(result,()=>{
    busy=false
    input.disabled=false
    refresh()
    if(matchMedia('(pointer:fine)').matches&&!modal.open)input.focus({preventScroll:true})
  })
}
// Replay a completed run without writing to the save or consuming a question.
$('#replay').onclick=()=>{
  if(busy)return
  busy=true
  depth=0
  updateDepth()
  $('#results').hidden=true
  hero.hidden=false
  let index=0
  function next(){
    if(index<run.log.length)travel(run.log[index++],next)
    else{busy=false;refresh()}
  }
  next()
}
$('form').onsubmit=e=>{e.preventDefault();submit(false)}
$('#skip').onclick=()=>submit(true)
daily.onclick=async()=>{
  if(snapshotDay!==day()){
    const current=day()
    tiers=await getTiers(current)
    snapshotDay=current
  }
  start('daily')
}
practice.onclick=()=>{if(run.mode!=='practice'||run.log.length===rounds)start('practice')}
$('#again').onclick=()=>start('practice')
// Review the frozen scores as of the start of this round. Later picks were
// still available then, and a top answer isn't necessarily tier five.
const distanceLabel=m=>m.toLocaleString('en-US')+' m'
function label(tag,text,cls){
  const node=document.createElement(tag)
  node.className=cls
  node.textContent=text
  return node
}
function answerList(list,items,chosen){
  list.replaceChildren()
  for(const a of items){
    const mine=a.name===chosen
    list.append(label('li',a.name+(mine?' ✓':''),mine?'mine':''))
  }
}
function comparison(i){
  const q=run.questions[i]
  return q.archived?null:matchShare(run.shares,q,run.log[i].name)
}
function paintComparison(i){
  const slot=$('#pickComparison'),match=comparison(i)
  slot.hidden=!match
  slot.replaceChildren()
  if(!match)return
  slot.append(label('strong',match.rank,'rankLabel'),
    label('span',match.label+' chose this answer','matchLabel'),
    label('small',match.count+' of '+match.total+' Daily picks · Last 90 days','sampleSize'))
}
function showRank(match){
  const badge=label('span',match.rank,'dailyRank')
  const track=label('span','','rankTrack')
  track.setAttribute('aria-hidden','true')
  track.style.setProperty('--filled',match.rarer+'%')
  badge.append(track)
  return badge
}
let reviewing=-1
function reviewRound(i){
  if(busy||run.log.length!==rounds||i<0||i>=rounds)return
  const q=run.questions[i],pick=run.log[i]
  const groups=ranks.map(()=>[])
  const available=roundTiers(q,run.log.slice(0,i),score)
  for(const [name,tier] of available){
    groups[tier].push({name,tier})
  }
  const top=groups.findLastIndex(group=>group.length)
  const best=meters[top],delta=best-pick.gain
  const opening=!modal.open
  reviewing=i
  if(opening){
    modal.classList.add('inspecting')
    modal.setAttribute('aria-labelledby','reviewPrompt')
    show(`<div class="reviewNav">
      <button id="prevPick" aria-label="Previous round">‹</button>
      <strong id="reviewRound"></strong>
      <button id="nextPick" aria-label="Next round">›</button>
    </div>
    <h1 id="reviewPrompt" aria-live="polite"></h1>
    <section class="pickBox" id="ownBox">
      <div class="pickTitle"><strong>Your answer</strong><span id="ownRank"></span></div>
      <div class="pickValue"><span id="reviewPick"></span><b id="ownGain"></b></div>
      <span id="pickComparison" hidden></span>
    </section>
    <section class="pickBox" id="bestBox">
      <div class="pickTitle"><strong id="bestHeading"></strong><span id="bestRank"></span></div>
      <div class="pickValue"><span id="reviewBest"></span><b id="bestGain"></b></div>
      <ul class="answers" id="reviewList"></ul>
    </section>
    <details id="allPicks"><summary id="moreTitle"></summary><section id="otherPicks"></section></details>
    <small id="reviewNote"></small>
    <button class="primary" id="backResults">Back to results</button>`)
    $('#backResults').onclick=()=>modal.close()
    $('#prevPick').onclick=()=>reviewRound((reviewing+rounds-1)%rounds)
    $('#nextPick').onclick=()=>reviewRound((reviewing+1)%rounds)
  }
  $('#reviewRound').textContent='Round '+(i+1)+' of '+rounds
  $('#reviewPrompt').textContent=q.prompt
  $('#ownBox').dataset.tier=pick.tier
  $('#ownRank').textContent=pick.tier?ranks[pick.tier]:''
  $('#reviewPick').textContent=pick.name||'Skipped'
  $('#ownGain').textContent=distanceLabel(pick.gain)
  paintComparison(i)
  $('#bestBox').dataset.tier=top
  $('#bestHeading').textContent=groups[top].length===1?'Best answer':'Best answers'
  $('#bestRank').textContent=ranks[top]
  $('#reviewBest').textContent=!delta ? 'You got the best score!'
    : pick.name ? distanceLabel(delta)+' deeper than your pick' : 'Available this round'
  $('#bestGain').textContent=distanceLabel(best)
  answerList($('#reviewList'),groups[top],pick.name)
  const others=$('#otherPicks')
  others.replaceChildren()
  let count=0
  for(let tier=top-1;tier>0;tier--){
    const items=groups[tier]
    if(!items.length)continue
    const title=label('h2',ranks[tier]+' · '+distanceLabel(meters[tier]),'rankHeading')
    title.dataset.tier=tier
    const list=document.createElement('ul')
    list.className='answers'
    answerList(list,items,pick.name)
    others.append(title,list)
    count+=items.length
  }
  $('#allPicks').open=false
  $('#allPicks').hidden=!count
  $('#moreTitle').textContent='Other answers by rarity ('+count+')'
  $('#reviewNote').textContent=(hasStats(run.tiers,q)?'Blended':'Provisional')+' scoring'+
    (available.size<q.answers.length?' · Earlier picks excluded':'')
  $('#dialogScroll').scrollTop=0
}
modal.onkeydown=e=>{
  if(reviewing<0||!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  reviewRound((reviewing+rounds+(e.key==='ArrowRight'?1:-1))%rounds)
}
modal.onclose=()=>{
  if(reviewing<0)return
  modal.classList.remove('inspecting')
  modal.removeAttribute('aria-labelledby')
  $('#log').children[reviewing]?.focus({preventScroll:true})
  reviewing=-1
}
function results(){
  const depth=sum(),zone=zoneAt(depth)
  const panel=$('#results')
  panel.dataset.zone=zone
  $('#resultsScroll').scrollTop=0
  $('#summary').textContent=depth===7000?'Portal reached!':run.mode==='daily'?'Daily dive complete':'Practice complete'
  $('#total').textContent=distanceLabel(depth)
  $('#finishZone').textContent=depth===7000?'Cave of Pianus':zones[zone]
  $('#scoring').textContent=scoringLabel()
  const log=$('#log')
  log.replaceChildren()
  const finished=run,rows=[]
  const model={zone,title:$('#summary').textContent,place:$('#finishZone').textContent,gains:run.log.map(r=>r.gain)}
  chart.start(model)
  if(run.mode==='daily'){
    const request=run.finishRequest??dailyDepths(run.seed)
    delete run.finishRequest
    request.then(data=>{
      if(data?.length&&run===finished&&log.children[0]===rows[0].row)chart.start({...model,rows:data})
    })
  }
  run.log.forEach((r,i)=>{
    const row=document.createElement('button')
    row.type='button'
    row.dataset.tier=r.tier
    row.setAttribute('aria-haspopup','dialog')
    const title=r.name||'Skipped'
    const rarity=r.tier?ranks[r.tier]:'See answers'
    const gain=(r.gain?'+':'')+distanceLabel(r.gain)
    const description='Round '+(i+1)+', '+title+', '+rarity+', '+gain
    row.setAttribute('aria-label',description+'. Review answers')
    const scoreBox=label('span','','scoreBox')
    scoreBox.append(label('b',gain,'gain'))
    rows.push({row,scoreBox,description})
    const copy=document.createElement('span')
    copy.className='pickText'
    copy.append(label('b',title,'answerName'),label('small',rarity,'rarity'))
    row.append(label('span',String(i+1),'roundNumber'),copy,scoreBox,label('span','›','chevron'))
    row.onclick=()=>reviewRound(i)
    log.append(row)
  })
  if(run.log.some(r=>r.name))getShares().then(shares=>{
    if(run!==finished||log.children[0]!==rows[0].row)return
    run.shares=shares
    rows.forEach(({row,scoreBox,description},i)=>{
      const match=comparison(i)
      if(!match)return
      scoreBox.append(showRank(match))
      row.setAttribute('aria-label',description+', '+match.rank+' by Daily rarity. Review answers')
    })
    if(reviewing>=0&&modal.open)paintComparison(reviewing)
  })
  $('#copy').textContent='Copy results'
  $('textarea').hidden=true
  $('#total').focus({preventScroll:true})
}
$('#copy').onclick=async()=>{
  const message=shareText(run)
  try{await navigator.clipboard.writeText(message);$('#copy').textContent='Copied!'}
  catch{const area=$('textarea');area.hidden=false;area.value=message;area.select()}
}
function show(html){
  $('article').innerHTML=html
  modal.showModal()
  $('#dialogScroll').scrollTop=0
}
const sourceLinks=`<details class="sources">
  <summary>Classic World sources</summary>
  <section><a href="https://ms-classic.com/">MS-Classic</a><span>Items, drops, crafting and quests</span></section>
  <section><a href="https://meowdb.com/msclassic/monsters">NiaDB</a><span>Monster traits, <a href="https://meowdb.com/msclassic/npcs/all">NPCs</a>, <a href="https://meowdb.com/msclassic/maps/all">maps</a>, <a href="https://meowdb.com/msclassic/npc-shops">shops</a> and <a href="https://meowdb.com/msclassic/skills">skills</a></span></section>
  <section><a href="https://msclassic.world/en/mobs/">MSClassic.world</a><span>Monster listings</span></section>
  <section><a href="https://www.treyexgaming.com/maplestory-classic-kerning-city-party-quest-kpq-guide/">Treyex Gaming</a><span>Kerning party quest guide</span></section>
  <a href="https://github.com/MMScrub/MapleDive/blob/main/SOURCES.md">All references and question notes ↗</a>
</details><small>Unofficial fan game · Data from <a href="https://ms-classic.com/">MS-Classic</a></small>`.replaceAll('<a ','<a target="_blank" rel="noopener noreferrer" ')
$('#help').onclick=()=>{
  show('<h1>How to dive</h1><button class="primary" id="scenery" type="button"></button><p>Answer five Classic questions. Find an obscure name to travel farther. Each answer works once per dive. One in a Mesillion goes to a single answer, sometimes two for broad questions. Misses are free. Skipping costs a round.</p><p>Type two letters to search. Tab fills the top match. Enter submits a clear match, a close spelling or the highlighted choice. Use the arrow keys to choose between matches. Suggestions can be wrong for the question. This starter set is incomplete.</p><b>Rarity tiers</b>'+ranks.slice(1).map((r,i)=>'<div>'+r+' · '+meters[i+1]+' m</div>').join('')+'<p>Daily resets at midnight UTC. Finish all five rounds with at least one correct answer to earn a streak day. Missing a UTC day breaks the streak. Daily and Practice bests are separate and save in this browser. Practice as often as you like.</p><p>After 20 shared Daily picks for a question, results show how rare your answer was over the last 90 days. Top 5% means at most 5% of picks were as rare or rarer. A longer bar means a rarer answer. Tap a round to see the exact count.</p>'+sourceLinks)
  if(endpoint){
    const info=document.createElement('p')
    info.textContent='Accepted picks help set rarity. A random daily code per question limits repeats. After 10 Daily picks on a question, previous days’ answers gradually influence its starting tiers. Small samples can only lower repeatedly popular picks by one tier. Practice never changes rarity.'
    const privacy=document.createElement('p')
    privacy.textContent='Sharing sends the matched answer ID, question, mode, date and a random daily ticket for that question. We count Daily and Practice separately. A completed Daily also shares its total depth with a separate random ticket. After 20 finishes, the chart compares your depth with today’s shared dives. Typed guesses stay in your browser. You can turn off future sharing below.'
    const sharing=document.createElement('button')
    sharing.className='primary'
    function update(){sharing.textContent=enabled()?'Stop sharing answers':'Share accepted answers'}
    sharing.onclick=()=>{toggleTracking();update()}
    update()
    $('article').append(info,privacy,sharing)
  }
  const toggle=$('#scenery')
  function label(){
    toggle.textContent=sceneryOn?'Pause map animations':'Resume map animations'
  }
  label()
  toggle.onclick=()=>{
    sceneryOn=!sceneryOn
    try{localStorage.setItem(sceneryKey,sceneryOn?'on':'paused')}catch{}
    label()
  }
}
$('#location').onclick=$('#rail').onclick=()=>show('<h1>Depth map</h1>'+zones.map((z,i)=>'<div>'+(zoneAt(depth)===i?'<b>◆ '+z+'</b>':z)+' · '+floors[i]+' m</div>').join(''))
$('#close').onclick=()=>modal.close()
let audio,sound=true
function icon(){
  $('#sound').setAttribute('aria-pressed',sound)
  $('#sound').innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M1 8h5l6-5v18l-6-5H1z"/><path stroke="currentColor" stroke-width="2.5" fill="none" d="'+(sound?'M15 7q5 5 0 10M18 3q9 9 0 18':'M15 8l8 8m0-8-8 8')+'"/></svg>'
}
// Original short procedural effects. Each event follows a real contact or cue.
function cue(event,tier){
  if(!sound||!window.AudioContext)return
  try{
    audio??=new AudioContext()
    if(audio.state==='suspended'&&event==='accept')audio.resume().catch(()=>{})
    const tone=(freq,end,duration,volume,type='sine',delay=0)=>{
      const oscillator=audio.createOscillator(),gain=audio.createGain()
      const t=audio.currentTime+delay
      oscillator.type=type
      oscillator.frequency.setValueAtTime(freq,t)
      oscillator.frequency.exponentialRampToValueAtTime(end,t+duration)
      gain.gain.setValueAtTime(.0001,t)
      gain.gain.exponentialRampToValueAtTime(volume,t+.005)
      gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
      oscillator.connect(gain).connect(audio.destination)
      oscillator.start(t);oscillator.stop(t+duration+.01)
    }
    switch(event){
      case 'accept':tone(420,970,.17,.085,'triangle');break
      case 'charge':tone(500+tier*120,780+tier*140,.21,.067);break
      case 'launch':
        tone(260,65,.23,.13,'triangle')
        tone(308,1500,.19,.038)
        break
      case 'step':tone(185,55,.071,.036,'triangle');break
      case 'rung':tone(450,173,.064,.032,'triangle');break
      case 'bubble':tone(430,920,.105,.029);break
      case 'zone':tone(910,1720,.34,.044);break
      case 'land':
        tone(158,46,.34,.08+tier*.023)
        tone(495+tier*80,490+tier*80,.44,.085,'triangle',.045)
        if(tier>=3)tone(1330,1322,.6,.046,'sine',.09)
        if(tier>=4)tone(1950,1947,.88,.029,'sine',.16)
        break
    }
  }catch{sound=false;icon()}
}
$('#sound').onclick=()=>{sound=!sound;icon();cue('accept',1)}
icon()
const applyUpdate=watchUpdates(()=>run?.mode==='daily'&&!run.log.length&&!busy&&!modal.open&&
  !input.value&&document.activeElement!==input)
const resume=typeof location!=='undefined'&&new URL(location.href).searchParams.get('resume')==='practice'
if(resume){
  const url=new URL(location.href)
  url.searchParams.delete('resume')
  history.replaceState(history.state,'',url)
}
start(resume?'practice':'daily')
requestAnimationFrame(tick)
new ResizeObserver(([e])=>{
  if(e.target.offsetHeight)document.body.style.setProperty('--panel',e.target.offsetHeight+'px')
}).observe($('#game'))
