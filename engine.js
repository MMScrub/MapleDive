import {entries, questions, originalCount, previousCount} from './data.js?v=064'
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
    const options=pool.filter(q=>group.test(q.legacy?.id||q.id))
    return pool.splice(pool.indexOf(options[h%options.length]),1)[0]
  })
}
// An update can shuffle today's deck. Resolve already played answers by
// saved ID, without changing the current deck sent to new players.
const knownRounds=new Map()
const currentID=new Map()
for(const q of questions){
  for(const version of [q,q.previous,q.legacy]){
    if(!version)continue
    knownRounds.set(version.id,version)
    currentID.set(version.id,q.id)
  }
}
export const savedQuestion=id=>knownRounds.get(id)
export function practiceDraw(seed,history){
  // Preserve the practice rotation when a prompt gains more answers.
  history=history.map(id=>currentID.get(id)||id)
  const seen=history.map(id=>({id}))
  const expired=new Set()
  const batch=deck(seed,seen,list=>list.forEach(q=>expired.add(q.id)))
  const ids=history.filter(id=>!expired.has(id))
  return {batch,history:[...ids,...batch.map(q=>q.id)].slice(-questions.length)}
}
export const normalize=s=>s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'')
const index=entries.map(e=>{
  const labels=[e.name,...(e.aliases||[])]
  return {...e,keys:labels.map(normalize),words:labels.flatMap(label=>label.split(/[^a-z0-9]+/i).map(normalize))}
})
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
// Group scrolls before fuzzy matching so a shorter rate never wins a grade tie.
const grades={10:'greater',60:'intermediate',100:'lesser'}
const scrollChoices=new Map()
const originalScrolls=new Set(questions.find(q=>q.id==='drops-scroll-wide')?.legacy?.answers)
for(const entry of index){
  if(!entry.name.includes(' Scroll: '))continue
  const base=entry.name.split(' Scroll: ')[0]
  const forms=[base,base+' Scroll',...entry.aliases.map(a=>a.replace(/\s*(10|60|100)%$/,''))]
  if(base==='Shoes Speed')forms.push('Shoe Speed Scroll','Scroll for Shoes Speed')
  if(base==='Overall Armor DEF')forms.push('Overall DEF','OA DEF','Overall DEF Scroll')
  for(const key of new Set(forms.map(normalize))){
    if(!scrollChoices.has(key))scrollChoices.set(key,[])
    scrollChoices.get(key).push({entry,cost:4,prefix:true})
  }
}
// Search the whole catalog so typing a prefix doesn't reveal which answers score.
export function search(value){
  const key=normalize(value)
  if(key.length<2)return []
  const limit=key.length>=13?3:key.length>=6?2:key.length>=3?1:0
  const hits=[]
  const choices=scrollChoices.get(key)
  if(choices?.length>1)return choices
  const rate=value.match(/(\d+)\s*%/)?.[1]||value.match(/(100|60|10)\s*$/)?.[1]
  const grade=value.match(/\b(greater|intermediate|lesser)\b/i)?.[1]?.toLowerCase()
  const stat=value.match(/\b(int|def|dex|luk|str|hp|mp|speed|accuracy)\b/i)?.[1]?.toLowerCase()
  for(const entry of index){
    if(entry.name.includes(' Scroll: ')){
      const label=entry.name.toLowerCase()
      if(rate&&!label.endsWith(': '+grades[rate]))continue
      if(grade&&!label.endsWith(': '+grade))continue
      if(stat&&!label.split(' scroll: ')[0].split(/[^a-z]+/).includes(stat))continue
    }
    let cost=Infinity
    for(const k of entry.keys){
      if(k===key)cost=0
      else {
        if(k.startsWith(key))cost=Math.min(cost,4)
        else if(key.length>=3&&k.includes(key)&&entry.words.some(w=>w.startsWith(key)))cost=Math.min(cost,5)
        if(!limit || (k.length<=3&&k!==entry.keys[0]) || k.length<3 || Math.abs(key.length-k.length)>limit)continue
        const d=distance(key,k)
        if(d<=limit && d*3<=Math.max(key.length,k.length))cost=Math.min(cost,d)
      }
    }
    if(isFinite(cost))hits.push({entry,cost,prefix:entry.keys.some(k=>k.startsWith(key))})
  }
  // Keep all drop scrolls discoverable when new vendor aliases also start
  // with 'Scroll for'. This order is independent of the active question.
  const generic=key.length>=4&&'scrollfor'.startsWith(key)
  const scrollOrder=hit=>hit.entry.name.endsWith(' Scroll: Lesser')?2:
    hit.entry.name.includes(' Scroll: ')&&!originalScrolls.has(hit.entry.name)?1:0
  return hits.sort((a,b)=>a.cost-b.cost||Number(b.prefix)-Number(a.prefix)||
    (generic?scrollOrder(a)-scrollOrder(b):0)||a.entry.name.localeCompare(b.entry.name,'en')
  ).slice(0,key.startsWith('scro')?12:4)
}
// Future frequency models can resolve a versioned tier per (prompt, entry).
export function provisionalTier(q,entry){
  return q.deepPick&&q.deepPick===entry.name?5:entry.tier
}
const byAnswer=new Map(entries.map(e=>[e.name,e]))
const activeQuestions=new Set(questions.flatMap(q=>q.previous?[q.id,q.previous.id]:[q.id]))
// Score only unused answers. Community tier wins, then a prompt-specific
// pick, editorial rarity and stable catalog order. Never use suggestion order.
export function roundTiers(q,log,rate=provisionalTier){
  const used=new Set(log.map(r=>r.name))
  const tiers=new Map()
  for(const name of q.answers){
    if(!used.has(name))tiers.set(name,rate(q,byAnswer.get(name)))
  }
  if(q.archived||!activeQuestions.has(q.id)||!tiers.size)return tiers
  const priority=name=>name===q.deepPick?6:byAnswer.get(name).tier
  const ranked=[...tiers.keys()].sort((a,b)=>tiers.get(b)-tiers.get(a)||priority(b)-priority(a))
  const limit=q.answers.length>=40?2:1
  for(const [i,name] of ranked.entries()){
    if(i===0)tiers.set(name,5)
    else if(i>=limit && tiers.get(name)===5)tiers.set(name,4)
  }
  return tiers
}
export function judge(q,value,log,rate=provisionalTier){
  const [hit,other]=search(value)
  if(!hit)return {error:'No match in this edition. Try another name.'}
  // Complete a single strong prefix or whole word. Never guess from a
  // short fragment, or use the answer key to break an ambiguous tie.
  if(hit.cost>=4&&(normalize(value).length<3||other||(!hit.prefix&&!hit.entry.words.includes(normalize(value)))))
    return {error:'Choose a suggestion or type more. Tab fills the first match.'}
  if(other?.cost===hit.cost&&other.prefix===hit.prefix)return {error:'Several matches. Press Tab to choose the first or use the arrow keys.'}
  const e=hit.entry
  if(log.some(r=>r.name===e.name))return {error:'Already used on this dive. Pick another.'}
  if(!q.answers.includes(e.name))return {error:'That’s outside this question’s answer list. Try again.'}
  const tier=roundTiers(q,log,rate).get(e.name)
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

// UTC dates, not elapsed hours, determine streaks. Keeping each daily high
// makes repeated results, replays and late finishes idempotent.
const dayMs=86400000
export function withFinish(stats,run){
  const depth=run.log.reduce((n,r)=>n+r.gain,0)
  if(run.log.length!==rounds||depth<=0||depth>7000||!Number.isInteger(depth))return stats
  if(run.mode==='practice')return {...stats,practice:Math.max(stats.practice,depth)}
  const daily={...stats.daily,[run.seed]:Math.max(stats.daily[run.seed]||0,depth)}
  return {...stats,daily}
}
export function records(stats,today){
  let date=Date.parse(today)
  if(!stats.daily[today])date-=dayMs
  let streak=0
  while(stats.daily[new Date(date).toISOString().slice(0,10)]){
    streak++
    date-=dayMs
  }
  return {streak,daily:Math.max(0,...Object.values(stats.daily)),practice:stats.practice}
}
export function countdown(now){
  const left=Math.ceil((dayMs-now%dayMs)/1000)
  return [Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(n=>String(n).padStart(2,'0')).join(':')
}
