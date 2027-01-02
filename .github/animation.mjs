// Drive the real answer form and canvas loop with deterministic frame times.
// No browser dependencies or exposed debug state in the game.
import assert from 'node:assert/strict'
import {deck,day,judge,practiceDraw} from '../engine.js'
const elements=new Map()
let frame,ready=false,clock=0
const poses=[],sounds=[],clouds=[]
function element(){
  return {children:[],dataset:{},style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},
    setAttribute(){},removeAttribute(){},focus(){},blur(){},
    append(...nodes){this.children.push(...nodes)},replaceChildren(...nodes){this.children=nodes}}
}
function get(key){
  if(!elements.has(key))elements.set(key,element())
  return elements.get(key)
}
const ctx=new Proxy({
  measureText:()=>({width:80}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(4*w*h)}),
  getImageData:(x,y,w,h)=>ctx.createImageData(w,h),
  createRadialGradient:()=>({addColorStop(){}}),
  createLinearGradient:()=>({addColorStop(){}}),
  drawImage(img,x,y){
    if(img.width===450&&img.height===250&&y===0&&x!==0)clouds.push(x)
    if(img.src?.includes('mage'))poses.push(x/128+y/128*8)
  }
},{get:(obj,key)=>obj[key]??(()=>{})})
const param={setValueAtTime(){},exponentialRampToValueAtTime(){}}
class AudioContext {
  currentTime=0
  createOscillator(){return {frequency:param,connect:g=>g,start:t=>sounds.push(t),stop(){}}}
  createGain(){return {gain:param,connect(){}}}
}
Object.assign(globalThis,{
  fetch:async()=>({ok:false}),window:globalThis,AudioContext,devicePixelRatio:1,
  document:{querySelector:get,body:element(),addEventListener(){},createElement:tag=>tag==="canvas"?{getContext:()=>ctx}:element()},
  ResizeObserver:class{observe(){}},
  Image:class{get naturalWidth(){return ready?1024:0}},
  performance:{now:()=>clock},
  requestAnimationFrame:cb=>{frame=cb}
})
function advance(n){
  for(let i=0;i<n;i++)frame(clock+=1000/60)
}
for(const reduced of [true,false]){
  globalThis.matchMedia=q=>({matches:reduced&&q.includes('reduced-motion')})
  elements.clear()
  const storage=new Map()
  globalThis.localStorage={getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)}
  for(const id of ["#logo","#world","#depthChart"])Object.assign(get(id),{getContext:()=>ctx,clientWidth:390,clientHeight:844})
  ready=false
  poses.length=sounds.length=0
  await import('../main.js?reduced='+reduced)
  const question=deck(day())[0]
  ready=true
  function checkSky(label,moving){
    clouds.length=0
    advance(90)
    assert.ok(clouds.length>1,label+' drew the sky')
    assert.equal(new Set(clouds).size>1,moving,label+' reduced='+reduced)
  }
  checkSky('Daily',true)
  const random=Math.random
  Math.random=()=>.2
  try{get('#practice').onclick()}finally{Math.random=random}
  checkSky('Practice',true)
  get('dialog').showModal=()=>{}
  get('#help').onclick()
  get('#scenery').onclick()
  checkSky('Paused scenery',false)
  get('#scenery').onclick()
  checkSky('Resumed scenery',true)
  get('#daily').onclick()
  ready=false
  const choice=question.answers.map(a=>judge(question,a,[])).sort((a,b)=>b.gain-a.gain)[0]
  const counts=question.answers.map(name=>name===choice.name?1:0)
  counts[counts.indexOf(0)]=19
  globalThis.fetch=async url=>url.endsWith('/v1/shares')&&reduced?
    {ok:true,json:async()=>({day:day(),shares:{[question.id]:counts}})}:{ok:false}
  get('#answer').value=choice.name
  get('form').onsubmit({preventDefault(){}})
  advance(90)
  assert.equal(get('#depth').textContent,'0 m')
  ready=true
  advance(90)
  const current=()=>parseInt(get('#depth').textContent)
  assert.ok(current()>0&&current()<choice.gain)
  assert.ok(new Set(poses.filter(i=>i>=16&&i<24)).size>=6)
  const before=current()
  document.hidden=true
  advance(100)
  assert.equal(current(),before)
  document.hidden=false
  advance(900)
  assert.equal(current(),choice.gain)
  assert.equal(get('#round').textContent,'Round 2 / 5')
  assert.ok(sounds.length>8)
  assert.equal(current(),choice.gain)
  for(let i=1;i<5;i++){
    get('#skip').onclick()
    advance(180)
  }
  await new Promise(resolve=>setImmediate(resolve))
  advance(3)
  assert.equal(get('#depthChart').dataset.painted,'true')
  assert.equal(get('#log').children.length,5)
  assert.equal(get('#streak').textContent,'1 day')
  assert.equal(get('#best').textContent,choice.gain.toLocaleString('en-US')+' m')
  assert.match(get('#untilReset').textContent,/^\d{2}:\d{2}:\d{2}$/)
  let copied
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{copied=text}}})
  await get('#copy').onclick()
  assert.ok(copied.endsWith('⬛ Skipped ×4'))
  assert.ok(!copied.includes(choice.name))
  navigator.clipboard.writeText=async()=>{throw new Error('Clipboard blocked')}
  get('textarea').select=()=>{}
  await get('#copy').onclick()
  assert.equal(get('textarea').value,copied)
  assert.equal(get('textarea').hidden,false)
  get('#log').children[0].onclick()
  assert.equal(get('#reviewPrompt').textContent,question.prompt)
  assert.equal(get('#pickComparison').hidden,!reduced)
  if(reduced){
    assert.equal(get('#log').children[0].children[2].children[1].textContent,'Top 5%')
    assert.equal(get('#pickComparison').children[2].textContent,'1 of 20 Daily picks · Last 90 days')
  }
  assert.ok(get('#reviewList').children.some(li=>li.textContent===choice.name+' ✓'))
  get('#log').children[1].onclick()
  assert.equal(get('#reviewPick').textContent,'Skipped')
  assert.equal(get('#pickComparison').hidden,true)
  assert.equal(get('#ownGain').textContent,'0 m')
  get('#prevPick').onclick()
  assert.equal(get('#reviewBest').textContent,'You got the best score!')
  get('#dialogScroll').scrollTop=240
  get('#nextPick').onclick()
  assert.equal(get('#dialogScroll').scrollTop,0)
  assert.equal(get('#reviewRound').textContent,'Round 2 of 5')

  // This practice deck has five distinct top-tier answers. Exercise actual
  // submissions and replay through the final celebration.
  Math.random=()=>.001
  try{get('#practice').onclick()}finally{Math.random=random}
  const picks=[]
  function finishPortal(){
    for(let n=0;n<2400&&current()!==7000;n++)advance(1)
    assert.equal(current(),7000)
    poses.length=0
    advance(150)
    for(let i=24;i<32;i++)assert.equal(poses.includes(i),!reduced)
    if(!reduced)assert.equal(get('#results').hidden,true)
    advance(40)
    assert.equal(get('#results').hidden,false)
    assert.equal(get('#resultsScroll').scrollTop,0)
    assert.equal(get('#total').textContent,'7,000 m')
    assert.equal(get('#finishZone').textContent,'Cave of Pianus')
    assert.equal(get('#depthChart').height,180)
    assert.equal(get('#best').textContent,'7,000 m')
    assert.equal(get('#streak').textContent,'1 day')
    assert.deepEqual(JSON.parse(storage.get('mapledive:records:1')),{daily:{[day()]:choice.gain},practice:7000})
  }
  for(const q of practiceDraw('0.001',practiceDraw('0.2',[]).history).batch){
    const result=q.answers.map(name=>judge(q,name,picks)).find(row=>row.tier===5)
    picks.push(result)
    get('#answer').value=result.name
    get('form').onsubmit({preventDefault(){}})
    if(picks.length<5)advance(900)
    else finishPortal()
  }
  get('#resultsScroll').scrollTop=160
  get('#replay').onclick()
  finishPortal()
}
console.log('Correct answer, delayed assets, sound events, reduced motion and perfect-run replay passed')
