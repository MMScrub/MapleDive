import {entries, questions, originalCount, previousCount} from './data.js?v=061'
export const zones=['Orbis','Orbis Tower','El Nath','Aqua Road','Deep Sea Dungeon']
export const floors=[0,200,1040,3000,6000]
export const zoneAt=m=>floors.findLastIndex(start=>m>=start)
export const ranks=['Pass','Beginner','Islander','Adventurer','Hidden Street','One in a Mesillion']
export const meters=[0,350,595,840,1120,1400]
export const rounds=5
export const day=()=>new Date().toISOString().slice(0,10)
export function deck(seed,previous=[],refill=(_list)=>{}){
  let h=1779033703
  for(const c of seed) h=Math.imul(h^c.charCodeAt(0),3432918353)
  const dated=/^\d{4}-\d{2}-\d{2}$/.test(seed)
  if(!dated||seed>'2026-12-30'){
    // The Worker bundles this function verbatim. Keep its helpers local.
    const families=[
      /^(victoria|starter|twenties|training|danger|boss|field-|hunt-|weak-|route-subway)/,
      /^(npc-|merchant|town|route)/,
      /^(job|skills-|first-skill|second-skill|build-)/,
      /^(magic-weapon|weapon|gear-)/
    ]
    const buckets=Array.from({length:5},()=>[])
    for(const q of questions){
      const i=families.findIndex(rx=>rx.test(q.id))
      buckets[i<0?4:i].push(q)
    }
    function shuffle(list,state){
      for(let i=list.length-1;i>0;i--){
        state=(Math.imul(state,1664525)+1013904223)>>>0
        const j=Math.floor(state/4294967296*(i+1))
        const temp=list[i]
        list[i]=list[j]
        list[j]=temp
      }
      return list
    }
    // Walk each fixed shuffled list once before repeating any of its prompts.
    const dayIndex=dated?(Date.parse(seed)-Date.UTC(2026,11,31))/86400000:0
    const seen=new Set(previous.map(q=>q.id))
    const picks=buckets.map((list,i)=>{
      if(dated)return shuffle(list,71983+i*177)[dayIndex%list.length]
      h=(Math.imul(h,1664525)+1013904223)>>>0
      const fresh=list.filter(q=>!seen.has(q.id))
      // A topic refills only after every prompt in it has appeared.
      if(!fresh.length)refill(list)
      const choices=fresh.length?fresh:list.filter(q=>!previous.slice(-5).some(old=>old.id===q.id))
      return choices[Math.floor(h/4294967296*choices.length)]
    })
    // A monster opens the dive. Mix up the other four topics each time.
    return [picks[0],...shuffle(picks.slice(1),h)]
  }
  const pool=questions.slice(0,seed<='2026-12-29'?originalCount:previousCount)
  const groups=[/^(victoria|starter|twenties|training|danger|boss|field-|weak-)/,/^(npc-|merchant|town|route)/,/^(job|skills-|first-skill|second-skill)/,/^(magic-weapon|weapon|mina|drops-|etc|materials|stock-|kpq)/,/./]
  return groups.map(group=>{
    h=(Math.imul(h,1664525)+1013904223)>>>0
    const options=pool.filter(q=>group.test(q.id))
    return pool.splice(pool.indexOf(options[h%options.length]),1)[0]
  })
}
export function practiceDraw(seed,history){
  const seen=history.map(id=>({id}))
  const expired=new Set()
  const batch=deck(seed,seen,list=>list.forEach(q=>expired.add(q.id)))
  const ids=history.filter(id=>!expired.has(id))
  return {batch,history:[...ids,...batch.map(q=>q.id)].slice(-questions.length)}
}
export const normalize=s=>s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'')
const index=entries.map(e=>({...e,keys:[e.name,...(e.aliases||[])].map(normalize)}))
// Restricted Damerau-Levenshtein, including adjacent swapped letters.
function distance(a,b){
  if(Math.abs(a.length-b.length)>3)return Infinity
  let prev, row=Array.from({length:b.length+1},(_,i)=>i)
  for(let i=1;i<=a.length;i++){
    const next=[i]
    for(let j=1;j<=b.length;j++){
      next[j]=Math.min(row[j]+1,next[j-1]+1,row[j-1]+Number(a[i-1]!==b[j-1]))
      if(i>1&&j>1&&a[i-2]===b[j-1]&&a[i-1]===b[j-2])next[j]=Math.min(next[j],prev[j-2]+1)
    }
    prev=row
    row=next
  }
  return row[b.length]
}
// Search the whole catalog so typing a prefix doesn't reveal which answers score.
export function search(value){
  const key=normalize(value)
  if(key.length<2)return []
  const limit=key.length>=13?3:key.length>=6?2:key.length>=3?1:0
  const hits=[]
  for(const entry of index){
    let cost=Infinity
    for(const k of entry.keys){
      if(k===key)cost=0
      else {
        if(k.startsWith(key))cost=Math.min(cost,4)
        else if(key.length>=3&&k.includes(key))cost=Math.min(cost,5)
        if(!limit || k.length<3 || Math.abs(key.length-k.length)>limit)continue
        const d=distance(key,k)
        if(d<=limit && d*3<=Math.max(key.length,k.length))cost=Math.min(cost,d)
      }
    }
    if(isFinite(cost))hits.push({entry,cost,prefix:entry.keys.some(k=>k.startsWith(key))})
  }
  // Keep all drop scrolls discoverable when new vendor aliases also start
  // with 'Scroll for'. This order is independent of the active question.
  const generic=key.length>=4&&'scrollfor'.startsWith(key)
  const lesser=hit=>Number(hit.entry.name.endsWith(' Scroll: Lesser'))
  return hits.sort((a,b)=>a.cost-b.cost||Number(b.prefix)-Number(a.prefix)||
    (generic?lesser(a)-lesser(b):0)||a.entry.name.localeCompare(b.entry.name,'en')
  ).slice(0,key.startsWith('scro')?12:4)
}
// Future frequency models can resolve a versioned tier per (prompt, entry).
export function provisionalTier(q,entry){
  return q.deepPick&&q.deepPick===entry.name?5:entry.tier
}
export function judge(q,value,log,rate=provisionalTier){
  const [hit,other]=search(value)
  if(!hit||hit.cost>3)return {error:'No match in this edition. Try another name.'}
  if(other?.cost===hit.cost&&other.prefix===hit.prefix)return {error:'Several matches. Press Tab to choose the first or use the arrow keys.'}
  const e=hit.entry
  if(log.some(r=>r.name===e.name))return {error:'Already used on this dive. Pick another.'}
  if(!q.answers.includes(e.name))return {error:'That’s outside this question’s answer list. Try again.'}
  const tier=rate(q,e)
  return {name:e.name,tier,gain:meters[tier]}
}

// Keep the challenge spoiler-free and readable without a color key.
export function shareText({mode,seed,log}){
  const daily=mode==='daily'
  const number=daily?1+(Date.parse(seed)-Date.UTC(2026,11,29))/86400000:0
  const depth=log.reduce((total,row)=>total+row.gain,0)
  const zone=zoneAt(depth)
  const icon=['☁️','🏛️','❄️','🌊','🌑'][zone]
  const lines=[
    '**🍁 MapleDive '+(daily?'Daily #'+number:'Practice')+'**',
    icon+' **'+depth.toLocaleString('en-US')+' m — '+zones[zone]+'**'
  ]
  const chips=['⬛','⬜','🟩','🟦','🟪','🟧']
  for(let tier=ranks.length-1;tier>=0;tier--){
    const count=log.filter(row=>row.tier===tier).length
    if(count)lines.push(chips[tier]+' '+(tier?ranks[tier]:'Skipped')+' ×'+count)
  }
  return lines.join('\n')
}
