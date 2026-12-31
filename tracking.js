import {provisionalTier} from './engine.js?v=060'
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
