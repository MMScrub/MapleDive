// Generate the same per-question starting tiers used by the offline client.
import {entries,questions} from '../data.js'
import {provisionalTier} from '../engine.js'
const byName=new Map(entries.map(entry=>[entry.name,entry]))
export const baselines=Object.fromEntries(questions.map(q=>[
  q.id,q.answers.map(name=>provisionalTier(q,byName.get(name)))
]))

// Thirty editorial picks worth of weight, with a permanent one-third floor.
// Only use sparse samples to cool repeatedly popular answers. Silence is
// weak evidence until each option would expect at least two picks on average.
export function blendTiers(base,counts){
  const n=counts.reduce((sum,value)=>sum+value,0)
  if(n<10)return null
  const weight=Math.min(2/3,n/(n+30))
  const sparse=n<Math.max(30,2*counts.length)
  return counts.map((count,i)=>{
    const initial=base[i]
    if(sparse){
      if(count<3||count*counts.length<2*n)return initial
      return Math.max(initial-1,Math.round(initial+weight*(1-initial)))
    }
    const ratio=(count+1)*counts.length/(n+counts.length)
    const observed=ratio>=2?1:ratio>=1?2:ratio>=.5?3:ratio>=.25?4:5
    const blended=Math.round(initial+weight*(observed-initial))
    return count<3?Math.max(initial,blended):blended
  })
}

