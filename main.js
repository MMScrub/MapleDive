import {deck,judge,search,day,rounds,zoneAt,floors,zones,ranks,meters} from './engine.js?v=030'
import {mountWorld,routeAt,atTime,journeyTime} from './world.js?v=040'
import {paintLogo} from './sprites.js?v=030'

const $=selector=>document.querySelector(selector)
const input=$('#answer'), choices=$('#choices'), modal=$('dialog')
const daily=$('#daily'), practice=$('#practice')
const render=mountWorld($('#world'))
const hero=$('#hero'),toast=$('#toast')
paintLogo($('#logo'))
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let run,cache,depth=0,busy=false,highlight=-1,frame=0,animation
const sum=()=>run.log.reduce((a,r)=>a+r.gain,0)
const storeKey='mapledive:01'
function save(){
  if(run.mode!=='daily')return
  cache=run
  try{localStorage.setItem(storeKey,JSON.stringify({date:run.seed,log:run.log}))}catch{}
}
function start(mode){
  if(busy)return
  const isDaily=mode==='daily', seed=isDaily?day():String(Math.random())
  if(run?.mode===mode&&run.seed===seed)return
  run={seed,mode,questions:deck(seed),log:[]}
  if(isDaily){
    if(cache?.seed===seed)run=cache
    else try{
      const saved=JSON.parse(localStorage.getItem(storeKey))
      if(saved?.date===seed)for(const r of saved.log.slice(0,rounds)){
        const result=r.name?judge(run.questions[run.log.length],r.name,run.log):pass()
        if(result.error)break
        run.log.push(result)
      }
    }catch{}
  }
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
const controls=$('#controls'),seek=$('#seek'),play=$('#play')
let preview=null
function togglePreview(playing){
  preview.playing=playing
  play.textContent=playing?'Pause':preview.ms===journeyTime?'Replay':'Play'
}
function seekTo(ms,playing){
  preview.ms=ms
  preview.snap=true
  preview.last=performance.now()
  togglePreview(playing)
}
$('#dev').onclick=()=>{
  if(busy)return
  busy=true
  input.blur()
  preview={savedDepth:depth,hidden:hero.hidden}
  document.body.classList.add('preview')
  controls.hidden=false
  hero.hidden=false
  seekTo(0,!reduce.matches)
  play.focus({preventScroll:true})
}
play.onclick=()=>{
  if(preview.ms===journeyTime)seekTo(0,true)
  else togglePreview(!preview.playing)
}
$('#rewind').onclick=()=>seekTo(0,true)
seek.oninput=()=>seekTo(routeAt(seek.valueAsNumber).ms,false)
$('#exit').onclick=()=>{
  depth=preview.savedDepth
  hero.hidden=preview.hidden
  preview=null
  busy=false
  controls.hidden=true
  document.body.classList.remove('preview')
  updateDepth()
  render(depth,performance.now(),reduce.matches,null)
  $('#dev').focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{
  if(!preview||modal.open)return
  if(e.key==='Escape')$('#exit').click()
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='SELECT'){
    e.preventDefault()
    play.click()
  }
})
function tick(t){
  if(preview){
    const dt=Math.min(64,Math.max(0,t-preview.last))
    preview.last=t
    if(preview.playing&&render.ready()&&!modal.open){
      preview.ms=Math.min(journeyTime,preview.ms+dt*Number($('#speed').value))
      if(preview.ms===journeyTime)togglePreview(false)
    }
    depth=atTime(preview.ms).depth
    seek.value=Math.round(depth)
    updateDepth()
    // Keep the selected running pose visible when paused or scrubbing.
    render(depth,t,false,{moving:preview.ms>0&&preview.ms<journeyTime,
      clock:preview.ms,snap:preview.snap})
    preview.snap=false
  }else if(animation){
    const {to,duration,finish,start,end}=animation
    const dt=Math.max(0,Math.min(64,t-animation.last))
    animation.last=t
    animation.elapsed+=dt
    const p=Math.max(0,Math.min(1,animation.elapsed/duration))
    const ramp=x=>x*x/.24
    const eased=(p<.12?ramp(p):p>.88?.88-ramp(1-p):p-.06)/.88
    depth=p===1?to:atTime(start+(end-start)*eased).depth
    updateDepth()
    animation.moving=p>0&&p<1&&end>start
    animation.snap=p===0
    render(depth,t,reduce.matches,animation)
    if(p===1&&animation.elapsed>=duration+animation.pause){
      animation=null
      document.body.classList.remove('travel')
      toast.replaceChildren()
      finish()
    }
  }else if(t-frame>(reduce.matches?200:32)){
    render(depth,t,reduce.matches,null)
    frame=t
  }
  requestAnimationFrame(tick)
}
function travel(result,finish){
  const {tier,gain,name}=result
  const color=['#fff2dd','#fff7e3','#88ff9c','#71daff','#e5a0ff','#ffbd48'][tier]
  document.body.style.setProperty('--reward',color)
  document.body.classList.add('travel')
  const label=document.createElement('b'), detail=document.createElement('span')
  label.textContent=gain?ranks[tier]+'!  +'+gain+' m':'Skipped'
  detail.textContent=name
  toast.replaceChildren(label,detail)
  const quick=reduce.matches||!gain
  const now=performance.now()
  const start=routeAt(depth).ms,end=routeAt(depth+gain).ms
  animation={start,end,to:depth+gain,last:now,elapsed:quick?0:-300,duration:quick?1:Math.max(850,(end-start)*.84+240),pause:quick?850:480,finish}
  if(!gain)return
  if(!quick){
    for(let i=0;i<10+tier*4;i++){
      const spark=document.createElement('em')
      const angle=i*2.4,radius=8+(i%5)*2.7
      spark.style.setProperty('--x',Math.cos(angle)*radius+'dvh')
      spark.style.setProperty('--y',Math.sin(angle)*radius+'dvh')
      spark.style.animationDelay=i*12+'ms'
      $('#sprite').append(spark)
      spark.onanimationend=()=>spark.remove()
    }
  }
  try{ping(tier)}catch{sound=false;icon()}
}
function note(error){
  $('#note').textContent=error||'Rarer answers take you deeper · Provisional scoring'
  $('#note').classList.toggle('bad',!!error)
}
function refresh(){
  const n=run.log.length,done=n===rounds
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
  const result=skip?pass():judge(run.questions[run.log.length],input.value,run.log)
  hideChoices()
  if(result.error){note(result.error);input.focus();return}
  busy=true
  input.blur()
  input.disabled=true
  run.log.push(result)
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
daily.onclick=()=>start('daily')
practice.onclick=()=>{if(run.mode!=='practice'||run.log.length===rounds)start('practice')}
$('#again').onclick=()=>start('practice')
function results(){
  $('#summary').textContent=run.mode==='daily'?'Daily · '+run.seed:'Practice complete'
  $('#total').textContent=zones[zoneAt(sum())]+' · '+sum()+' m'
  $('#log').innerHTML=run.log.map((r,i)=>'<div><span>'+(r.name||'Skipped')+'</span><small>'+(r.tier?ranks[r.tier]:'Pass')+' · '+r.gain+' m</small></div>').join('')
  $('#copy').textContent='Copy results'
  $('textarea').hidden=true
}
$('#copy').onclick=async()=>{
  const link=location.protocol==='https:'?'\n'+location.origin+location.pathname:''
  const message='🍁 MapleDive · '+$('#summary').textContent+'\n'+run.log.map(r=>['⬛','⬜','🟩','🟦','🟪','🟧'][r.tier]).join('')+'\n'+$('#total').textContent+' (provisional)'+link
  try{await navigator.clipboard.writeText(message);$('#copy').textContent='Copied!'}
  catch{const area=$('textarea');area.hidden=false;area.value=message;area.select()}
}
function show(html){
  $('article').innerHTML=html
  modal.showModal()
}
$('#help').onclick=()=>show('<h1>How to dive</h1><p>Answer five Classic questions. Find an obscure name to travel farther. Each answer works once per dive. Misses are free. Skipping costs a round.</p><p>Type two letters to search. Tab fills the top match. Enter submits a close spelling or the highlighted choice. Suggestions can be wrong for the question. This starter set is incomplete.</p><b>Provisional tiers · editorial estimates</b>'+ranks.slice(1).map((r,i)=>'<div>'+r+' · '+meters[i+1]+' m</div>').join('')+'<p>Daily resets at midnight UTC. Progress saves in this browser. Practice as often as you like.</p><a href="https://ms-classic.com/" target="_blank" rel="noopener">Data · MS-Classic</a> · <a href="https://meowdb.com/msclassic/npcs/all" target="_blank" rel="noopener">NiaDB</a> · <a href="https://github.com/MMScrub/MapleDive/blob/main/SOURCES.md" target="_blank" rel="noopener">Sources</a> · Unofficial fan game')
$('#location').onclick=$('#rail').onclick=()=>show('<h1>Depth map</h1>'+zones.map((z,i)=>'<div>'+(zoneAt(depth)===i?'<b>◆ '+z+'</b>':z)+' · '+floors[i]+' m</div>').join(''))
$('#close').onclick=()=>modal.close()
let audio,sound=true
function icon(){
  $('#sound').setAttribute('aria-pressed',sound)
  $('#sound').innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M1 8h5l6-5v18l-6-5H1z"/><path stroke="currentColor" stroke-width="2.5" fill="none" d="'+(sound?'M15 7q5 5 0 10M18 3q9 9 0 18':'M15 8l8 8m0-8-8 8')+'"/></svg>'
}
function ping(tier){
  if(!sound||!window.AudioContext)return
  audio??=new AudioContext()
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
  o.type='triangle'
  o.frequency.value=320+tier*95
  o.frequency.exponentialRampToValueAtTime(1100+tier*150,t+.12)
  g.gain.value=.08
  g.gain.exponentialRampToValueAtTime(.001,t+.26)
  o.connect(g).connect(audio.destination)
  o.start();o.stop(t+.28)
}
$('#sound').onclick=()=>{sound=!sound;icon();ping(1)}
icon()
start('daily')
requestAnimationFrame(tick)
new ResizeObserver(([e])=>{
  if(e.target.offsetHeight)document.body.style.setProperty('--panel',e.target.offsetHeight+'px')
}).observe($('#game'))
