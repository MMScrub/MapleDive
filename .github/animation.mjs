// Drive the real answer form and canvas loop with deterministic frame times.
// No browser dependencies or exposed debug state in the game.
import assert from 'node:assert/strict'
import {deck,day,judge} from '../engine.js'
const elements=new Map()
let frame,ready=false,clock=0
const poses=[],sounds=[]
function element(){
  return {children:[],dataset:{},style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},
    setAttribute(){},removeAttribute(){},focus(){},blur(){},
    append(n){this.children.push(n)},replaceChildren(...nodes){this.children=nodes}}
}
function get(key){
  if(!elements.has(key))elements.set(key,element())
  return elements.get(key)
}
const ctx=new Proxy({
  createImageData:(w,h)=>({data:new Uint8ClampedArray(4*w*h)}),
  getImageData:(x,y,w,h)=>ctx.createImageData(w,h),
  createRadialGradient:()=>({addColorStop(){}}),
  createLinearGradient:()=>({addColorStop(){}}),
  drawImage(img,x,y){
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
  window:globalThis,AudioContext,devicePixelRatio:1,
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
  for(const id of ["#logo","#world"])Object.assign(get(id),{getContext:()=>ctx,clientWidth:390,clientHeight:844})
  ready=false
  poses.length=sounds.length=0
  await import('../main.js?reduced='+reduced)
  const question=deck(day())[0]
  const choice=question.answers.map(a=>judge(question,a,[])).sort((a,b)=>b.gain-a.gain)[0]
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
  get('#dev').onclick()
  get('#jackpot').onclick()
  advance(900)
  assert.equal(current(),1400)
  get('#exit').onclick()
  assert.equal(current(),choice.gain)
}
console.log('Correct answer, delayed assets, sound events, reduced motion and Legendary preview passed')
