import {provisionalTier} from './engine.js?v=064'
export const endpoint='https://mapledive-counts.mmscrub.workers.dev'
const preference='mapledive:contribute'
export function enabled(){
  try{return localStorage.getItem(preference)!=='off'}catch{return false}
}
export function toggleTracking(){
  try{localStorage.setItem(preference,enabled()?'off':'on')}catch{}
}
export async function getTiers(day){
  if(!endpoint)return {}
  try{
    const res=await fetch(endpoint+'/v1/tiers',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(1800)})
    if(!res.ok)return {}
    const data=await res.json()
    if(data.day===day&&data.tiers&&typeof data.tiers==='object')return data.tiers
  }catch{}
  return {}
}
export function hasStats(tiers,q){
  const row=tiers[q.id]
  return Array.isArray(row)&&row.length===q.answers.length&&row.every(n=>Number.isInteger(n)&&n>=1&&n<=5)
}
export function rate(tiers,q,entry){
  return hasStats(tiers,q)?tiers[q.id][q.answers.indexOf(entry.name)]:provisionalTier(q,entry)
}
export function record(mode,day,q,name){
  if(!endpoint||!enabled()||!name)return
  try{
    // Rotate per question and day. Never send the text box, aliases or a profile.
    const key='mapledive:ticket:'+mode+':'+q.id
    const saved=JSON.parse(localStorage.getItem(key)||'null')
    const ticket=saved?.day===day?saved.ticket:crypto.randomUUID()
    localStorage.setItem(key,JSON.stringify({day,ticket}))
    fetch(endpoint+'/v1/vote',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
      headers:{'Content-Type':'application/json'},keepalive:true,
      body:JSON.stringify({day,mode,question:q.id,answer:q.answers.indexOf(name),ticket})
    }).catch(()=>{})
  }catch{} // Local play always works, including with storage disabled.
}

// Results only. Never feed live percentages back into the frozen scoring model.
export async function getShares(){
  if(!endpoint)return {}
  try{
    const res=await fetch(endpoint+'/v1/shares',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(3000)})
    if(res.ok){
      const data=await res.json()
      if(data.day===new Date().toISOString().slice(0,10))return data.shares||{}
    }
  }catch{}
  return {}
}
export function matchShare(shares,q,name){
  const counts=shares?.[q.id],index=q.answers.indexOf(name)
  if(index<0||!Array.isArray(counts)||counts.length!==q.answers.length||
    !counts.every(n=>Number.isSafeInteger(n)&&n>=0))return null
  const total=counts.reduce((sum,n)=>sum+n,0)
  if(total<20||!Number.isSafeInteger(total))return null
  const count=counts[index],percent=count/total*100
  const label=percent>0&&percent<1?'<1%':percent>99&&percent<100?'>99%':Math.round(percent)+'%'
  // Inclusive upper rank. All equally frequent picks get the same percentile.
  const tail=counts.reduce((sum,n)=>sum+(n<=count?n:0),0)
  const rank=count===0?'Unpicked':tail===total?'Most common':'Top '+Math.ceil(100*tail/total)+'%'
  return {count,total,percent,label,rank,rarer:100*(total-tail)/total}
}

// Use an independent daily ticket. No way to join five answer tickets to a finish.
export async function dailyDepths(day,score){
  if(!endpoint||day!==new Date().toISOString().slice(0,10))return []
  const options={credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'}
  if(score!==undefined&&enabled()){
    try{
      const key='mapledive:finish',old=JSON.parse(localStorage.getItem(key)||'null')
      const ticket=old?.day===day?old.ticket:crypto.randomUUID()
      localStorage.setItem(key,JSON.stringify({day,ticket}))
      Object.assign(options,{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({day,score,ticket}),keepalive:true})
    }catch{}
  }
  try{
    const res=await fetch(endpoint+'/v1/finishes',{...options,signal:AbortSignal.timeout(2200)})
    if(res.ok){
      const data=await res.json()
      if(data.day===day)return data.depths
    }
  }catch{}
  return []
}
