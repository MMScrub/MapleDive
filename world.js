// Boot contacts use logical pixels. The map atlas is drawn at twice this density.
// A waypoint may fix a depth. Between these marks, follow arc length.
const points=[
  [437,277,0],[468,285],[503,297],[528,312],[547,330],[557,350],[549,367],[528,384],[505,392,200],
  [475,403],[426,421],[381,439],[340,458],[298,475],[257,484,350],
  [257,581,430,'climb'],[355,581,495],[438,581,545,'rear'],
  [482,581,595,'rear'],[523,581,null,'rear'],[545,585,640,'rear'],[535,601],[506,624],[476,641],
  [437,657],[386,675],[337,694],[294,712],[252,727,840],[232,734],
  [255,742,null,'inner'],[298,750,null,'inner'],[347,758,null,'inner'],[394,766,null,'inner'],
  [444,775,null,'inner'],[477,782,null,'inner'],[509,791,null,'inner'],[520,807,1040],
  [501,826],[474,841],[427,864],[378,888],[320,913],[277,935],[236,962],
  [211,987],[204,1018],[217,1034],[272,1054],[328,1073],[354,1089],[346,1108],[325,1126,3000],
  [295,1148],[250,1176],[204,1201],[175,1225],[171,1248],[185,1263],
  [233,1272],[254,1276],[265,1292],[315,1297],[375,1302],[408,1314,null,'swim'],[419,1349,null,'swim'],[393,1382,4795,'swim'],
  [363,1391],[333,1402],[309,1417],[288,1436],[272,1459],[266,1472],[272,1484],[287,1496],[310,1507],[350,1515],[383,1527],
  [401,1540],[413,1564],[409,1575,6000],[380,1600],[351,1625],[339,1639],[377,1645],[413,1661],[441,1678],
  [456,1694,6200],[409,1716],[364,1740],[310,1758],[279,1771],[249,1786],[232,1787,6440],
  [206,1820,6478,'drop'],[175,1827],[142,1839],[82,1861,6580],[61,1881,null,'swim'],[83,1920,null,'swim'],[117,1946,null,'swim'],[151,1966,6720,'swim'],
  [183,1991],[233,2019],[290,2046],[330,2064],[358,2069],[396,2060],[411,2049],[421,2035,7000]
]
let total=0,anchor=0
const route=[]
for(const [x,y,depth,mode='walk'] of points){
  const last=route.at(-1)
  if(last)total+=Math.hypot(x-last.x,y-last.y)
  route.push({x,y,depth,mode,distance:total})
  if(depth!=null){
    const a=route[anchor]
    for(let i=anchor+1;i<route.length-1;i++){
      const b=route[i]
      b.depth=a.depth+(depth-a.depth)*(b.distance-a.distance)/(total-a.distance)
    }
    anchor=route.length-1
  }
}
// Playback uses path length rather than meters. Climbing and swimming take
// longer per pixel than running. The clock is shared by real dives and Dev.
// Keep the turn centered on the actual extremum of the rounded path.
function radiusAt(i){
  const l=route[i-1],m=route[i],r=route[i+1]
  if(!l||!r||m.mode==='climb'||r.mode==='climb')return 0
  return Math.min((m.distance-l.distance)*.5,(r.distance-m.distance)*.5,14)
}
let elapsed=0
const bends=[]
const ladder=route.find(r=>r.mode==='climb')
for(let i=0;i<route.length;i++){
  const a=route[i-1],b=route[i],next=route[i+1]
  const speed=b.mode==='climb'?76:b.mode==='swim'?104:166
  if(a)elapsed+=1000*(b.distance-a.distance)/speed
  b.ms=elapsed
  if(a&&next&&b.mode!=='swim'&&next.mode!=='swim'&&(b.x-a.x)*(next.x-b.x)<0){
    const incoming=(b.x-a.x)/(b.distance-a.distance)
    const outgoing=(next.x-b.x)/(next.distance-b.distance)
    const distance=b.distance+radiusAt(i)*(2*incoming/(incoming-outgoing)-1)
    bends.push({distance,poses:b.x>a.x?[24,25,26,27,28]:[28,27,26,25,24]})
  }
}
export const journeyTime=elapsed
export const atTime=t=>sample('ms',t)
function sample(key,value){
  let i=route.findIndex((r,i)=>i&&r[key]>=value)
  if(i<0)i=route.length-1
  const b=route[i],a=route[i-1]
  const u=Math.min(1,Math.max(0,(value-a[key])/(b[key]-a[key])))
  const lerp=k=>a[k]+(b[k]-a[k])*u
  const distance=lerp('distance')
  let x=lerp('x'),y=lerp('y')
  // Round only local corners, leaving the ladder on its vertical centerline.
  const corner=u<.5?i-1:i
  const l=route[corner-1],m=route[corner],r=route[corner+1]
  let dir=b.x<a.x?-1:1
  const radius=radiusAt(corner)
  if(radius){
    const before=m.distance-l.distance,after=r.distance-m.distance
    const delta=distance-m.distance
    if(Math.abs(delta)<radius){
      const t=(delta+radius)/(2*radius)
      const curve=k=>m[k]+(l[k]-m[k])*radius/before*(1-t)**2+(r[k]-m[k])*radius/after*t*t
      x=curve('x');y=curve('y')
      const dx=(m.x-l.x)/before*(1-t)+(r.x-m.x)/after*t
      dir=dx<0?-1:1
    }
  }
  // At an exact shore stop, show the standing pose on the landing.
  const mode=b.mode==='swim'&&u===1&&route[i+1]?.mode==='walk'?'walk':b.mode
  return {x,y,depth:lerp('depth'),distance,ms:lerp('ms'),mode,dir,u}
}
export const routeAt=m=>sample('depth',m)
export const atDistance=d=>sample('distance',d)

const waterEdges=route.filter((p,i)=>i<route.length-1&&
  (p.mode==='swim')!==(route[i+1].mode==='swim'))
const masks={
  rear:[[425,515,29,68],[508,500,27,83]],
  inner:[[432,727,29,97]]
}
export function poseAt(p,time,moving){
  if(p.mode==='swim')return 12+Math.floor(time/105)%4
  if(p.mode==='climb')return 8+Math.floor(p.distance/8)%4
  if(!moving)return time%3900>3750?1:0
  if(p.mode==='drop')return 16
  const turn=bends.find(b=>Math.abs(b.distance-p.distance)<26)
  if(turn)return turn.poses[Math.min(4,Math.floor((p.distance-turn.distance+26)*5/52))]

  if(p.distance<ladder.distance&&ladder.distance-p.distance<114)return 29
  if(p.distance>ladder.distance&&p.distance-ladder.distance<15)return 31
  return 16+Math.floor(p.distance/8)%8
}
// Scenery scale relative to 0.5.8. Compensate around the boots so the
// magician retains the same screen size and follows the same route.
const sceneryScale=.9
// Six beats on the portal landing. Each hop starts and ends on the same tile.
export const victoryDuration=2400
function victory(c,ms){
  const beat=Math.floor(ms/400),u=ms%400/400
  const arc=4*u*(1-u)
  const spin=beat===2||beat===3
  const side=beat%2?-1:1
  const pose=spin?Math.floor(ms/100-8)+24:
    beat===5?26:u<.15||u>.85?26:u<.5?17:18
  for(let i=0;i<10;i++){
    const t=(ms/800+i*.31)%1
    const x=Math.round((i%2?1:-1)*(21+(i*7)%19+6*t))
    const y=-Math.round(11+i%4*10+46*t)
    const r=Math.round(3*Math.sin(Math.PI*t))
    if(!r)continue
    c.fillStyle=i%3?'#ffbf45':'#73faff'
    c.fillRect(x-r,y,2*r+1,1)
    c.fillRect(x,y-r,1,2*r+1)
    c.fillStyle='#fffbe2'
    c.fillRect(x-1,y-1,3,3)
  }
  c.translate(spin||beat===5?0:Math.round(side*5*arc),
    -Math.round(spin?16*Math.sin(Math.PI*(beat-2+u)/2):beat===5?0:9*arc))
  return {pose,flip:pose>=24?1:side}
}
function traveler(c,sheet,p,time,moving,victoryMs){
  const swim=p.mode==='swim',climb=p.mode==='climb'
  const pose=poseAt(p,time,moving)
  const flip=pose>=24?1:climb?(pose<10?1:-1):p.dir
  const phase=(p.distance%32)/32
  const lift=p.mode==='drop'?28*p.u*(1-p.u):swim?3*Math.sin(time*.006):climb?0:moving?Math.max(0,Math.cos((phase-.1)*Math.PI*2))*2:0
  c.save()
  // Swimming poses have tucked feet. Ease them onto the stone at both ends.
  let landing=0
  if(swim)for(const edge of waterEdges){
    landing=Math.max(landing,smooth(1-Math.abs(edge.distance-p.distance)/25))
  }
  c.translate(Math.round(p.x*2)/2,Math.round(p.y*2)/2)
  c.scale(1/sceneryScale,1/sceneryScale)
  c.translate(0,1+Math.round(landing*(12+lift)))
  if(!climb&&!swim&&p.mode!=='drop'){
    const shadow=c.createRadialGradient(0,0,1,0,0,15)
    shadow.addColorStop(0,'#18122d94');shadow.addColorStop(1,'#18122d00')
    c.save();c.scale(1,.22);c.fillStyle=shadow
    c.fillRect(-16,-16,32,32);c.restore()
  }
  const dance=victoryMs>=0&&victoryMs<victoryDuration?victory(c,victoryMs):null
  const frame=dance?.pose??pose
  c.scale(dance?.flip??flip,1)
  c.drawImage(sheet,frame%8*128,Math.floor(frame/8)*128,128,128,-32,-62-Math.round(lift),64,64)
  c.restore()
}
// A bubble trail bridges the two flooded breaks in the stone path.
function currents(c,t,top,height){
  c.lineWidth=.9
  for(let i=1;i<route.length;i++){
    const a=route[i-1],b=route[i]
    if(b.mode!=='swim'||a.y>top+height+24||b.y<top)continue
    for(let j=0;j<3;j++){
      const u=1-((j+t/900)%3)/3
      const x=a.x+(b.x-a.x)*u+3*Math.sin(j+i+t/680)
      const y=a.y+(b.y-a.y)*u-12
      c.strokeStyle='#b9faffbb'
      c.beginPath();c.arc(x,y,1.5+j*.65,0,Math.PI*2);c.stroke()
      c.fillStyle='#f0ffff';c.fillRect(x-1,y-2,1.4,1.4)
    }
  }
}
function air(c,t,top,height,player){
  for(let i=0;i<110;i++){
    const snow=i%2===0
    const y=snow?555+(i*109+t*.023)%565:2161-(i*127+t*.039)%1045
    if(y<top||y>top+height)continue
    const x=(i*257)%724+Math.sin(t*.001+i)*8
    c.beginPath()
    c.arc(x,y,1+i%4*.65,0,7)
    if(snow){c.fillStyle='#fffd';c.fill()}
    else{c.strokeStyle='#c4fcff96';c.lineWidth=.9;c.stroke()}
  }
  if(player.y>1130)for(let i=0;i<5;i++){
    const u=(t/1350+i*.2)%1
    c.beginPath();c.arc(player.x+Math.sin(i+t/400)*7,player.y-36-u*52,1+u*2,0,7)
    c.strokeStyle='rgba(197,252,255,'+(1-u)+')';c.stroke()
  }
}
// Motes drift in a nearer plane than the masonry and distant snowfall.
function motes(c,t,x,y,w,h){
  for(let i=0;i<24;i++){
    const v=(i*103+3000-y*1.2-t*.018)%h
    const u=(i*193+1000-x*1.14+9*Math.sin(t*.001+i))%w
    c.fillStyle=y+v>1120?'#afffff':'#fff9ac'
    c.globalAlpha=.36+.3*Math.sin(t*.003+i)
    c.fillRect(x+u-3,y+v,7,1)
    c.fillRect(x+u,y+v-3,1,7)
  }
  c.globalAlpha=1
}
function smooth(n){
  const u=Math.max(0,Math.min(1,n))
  return u*u*(3-2*u)
}
function effects(c,a,p){
  const {elapsed,duration,tier,trail,color}=a
  const x=p.x,y=p.y-23
  c.save()
  if(a.moving){
    const last=trail.at(-1)
    if(!last||elapsed-last.birth>=26)trail.push({x:p.x,y:p.y-7,birth:elapsed})
  }
  while(trail.length&&elapsed-trail[0].birth>370)trail.shift()
  for(const particle of trail){
    const life=(elapsed-particle.birth)/370
    c.globalAlpha=(1-life)*.88
    c.fillStyle=color
    const dx=particle.x+Math.sin(particle.birth)*life*8
    const dy=particle.y-life*(tier*3+5)
    c.fillRect(dx-2,dy-1,5,2)
    c.fillStyle='#fff7cc'
    c.fillRect(dx,dy-2,1,5)
  }
  const arrived=elapsed>=duration
  const age=arrived?elapsed-duration:elapsed
  if(age<640){
    const f=age<0?-age/a.windup:1-(1-age/640)**3
    const count=6+tier*4
    c.globalAlpha=age<0?1-f:1-age/640
    for(let i=0;i<count;i++){
      const angle=i*2.4+(age<0?f*2:0)
      const r=(20+tier*6+i%5*6)*f+8
      const px=x+Math.cos(angle)*r,py=y+Math.sin(angle)*r
      c.fillStyle=i%2?color:'#fff1a5'
      c.fillRect(px-3,py-1,7,2);c.fillRect(px,py-4,1,8)
    }
    if(age>=0&&tier>=3){
      c.strokeStyle=color;c.lineWidth=2*(1-f)+.5
      c.beginPath();c.ellipse(x,p.y,9+f*57,3+f*10,0,0,Math.PI*2);c.stroke()
    }
  }
  c.restore()
}
// Local details use the original 2x atlas coordinates relative to the village.
// The return flight was painted one riser too high behind the marble column.
// Continue the existing stone down, tapering the correction into the turn.
function landing(c,map){
  c.save();c.translate(0,634);c.scale(1,-1)
  c.drawImage(map,924,1471,90,46,924,271,90,46);c.restore()
  // Reuse the previous two intact treads up to the first front-facing step.
  c.drawImage(map,776,1519,49,61,924,346,49,61)
  c.drawImage(map,825,1529,40,56,973,356,41,56)
  c.drawImage(map,977,1566,37,62,977,366,37,62)
}
function mill(c,plate,t){
  if(!plate.naturalWidth)return
  c.save()
  c.beginPath()
  c.moveTo(1080,89)
  for(const [x,y] of [[1128,15],[1360,15],[1390,293],[1340,318],[1334,346],
      [1161,346],[1153,304],[1080,304]])c.lineTo(x,y)
  c.closePath();c.clip()
  c.drawImage(plate,1076,0,372,380)
  c.restore()
  c.save()
  c.translate(1218,176);c.scale(.88,.88)
  c.rotate(.74+t*.00048+.034*Math.sin(t*.0012))
  function timber(x,y,w,h){
    c.fillStyle='#21142a';c.fillRect(x,y,w,h)
    c.fillStyle='#905029';c.fillRect(x+3,y+3,w-6,h-6)
    c.fillStyle='#ffcc65';c.fillRect(x+4,y+4,w-9,3)
  }
  for(let i=0;i<4;i++){
    c.rotate(Math.PI/2)
    timber(0,-8,54,16)
    timber(36,-31,118,62)
    c.fillStyle='#dfbfa5';c.fillRect(44,-22,101,44)
    c.fillStyle='#fff5e5';c.fillRect(46,-18,97,39)
    c.fillStyle='#fffdf5';c.fillRect(46,-18,97,9)
    for(const x of [76,110]){
      c.fillStyle='#b98e78';c.fillRect(x,-22,4,44)
      c.fillStyle='#eed8cc';c.fillRect(x+4,-22,2,44)
    }
    timber(32,-35,126,13)
  }
  for(const [r,color] of [[20,'#21142a'],[16,'#874126'],[12,'#ffc85b'],[9,'#69351e'],[5,'#fff39a']]){
    c.fillStyle=color;c.beginPath();c.arc(0,0,r,0,7);c.fill()
  }
  c.restore()
}
function village(c,map,plate,t){
  c.save()
  c.translate(0,600);c.scale(.5,.5)
  landing(c,map)
  for(const [x,y,r] of [[194,376,40],[321,442,31],[411,428,36],[521,495,29],
      [1105,567,32],[1177,567,33],[1303,564,34],[665,494,52],[760,489,47],[1218,271,25]]){
    const light=c.createRadialGradient(x,y,0,x,y,r)
    light.addColorStop(0,'#fff6b4');light.addColorStop(.46,'#ffaf32aa');light.addColorStop(1,'#ff872200')
    c.globalAlpha=.45+.22*Math.sin(x+t*.003)+.08*Math.sin(t*.008+y)
    c.fillStyle=light;c.fillRect(x-r,y-r,2*r,2*r)
  }
  c.globalAlpha=1
  mill(c,plate,t)
  // The original plume is part of the mountain painting. Continue the blue slope
  // inside its silhouette before drawing the moving puffs.
  c.save()
  c.beginPath()
  c.moveTo(220,171)
  for(const [x,y] of [[222,148],[240,136],[245,125],[265,114],[289,120],
    [304,118],[314,108],[334,108],[346,125],[346,148],[321,173],
    [308,171],[300,184],[282,190],[276,199],[262,202],[231,202],[225,183]])c.lineTo(x,y)
  c.closePath()
  c.fillStyle='#477fe6';c.fill()
  c.restore()
  // Wind carries the smoke away from the stairway. Each flue has its own phase.
  for(const [x,y,wind,size] of [[250,202,1,1],[1154,427,-1,.68],[1247,411,-1,.52]]){
    for(let i=8;i>=0;i--){
      const u=(t/3000+x*.017+i/9)%1
      const px=x+wind*size*(84*u*u+23*Math.sin(9*u+t*.002)*u)
      const py=y-size*156*u
      const r=size*(10+23*u)
      c.globalAlpha=.96*(1-u)**.95
      for(const [dy,color] of [[5,'#5a6089'],[2,'#c8c9e0'],[0,'#fff9fa']]){
        c.fillStyle=color
        c.beginPath()
        for(let j=-4;j<=4;j++){
          const w=2*Math.round(r*Math.sqrt(1-(j/4.5)**2)/2)
          c.rect(Math.round(px)-w,Math.round(py+j*r/4)+dy,2*w,Math.ceil(r/4)+1)
        }
        c.fill()
      }
    }
  }
  c.restore()
}
// Ambient layers are extracted once at native atlas resolution. Retain the
// original ink outlines and let the map show through outside the small masks.
function surface(w,h){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  return canvas
}
function pixels(map,x,y,w,h){
  const canvas=surface(w,h),ctx=canvas.getContext('2d')
  ctx.drawImage(map,x,y,w,h,0,0,w,h)
  return {canvas,ctx,image:ctx.getImageData(0,0,w,h)}
}
// Local school bounds in source pixels. Last entries describe horizontal
// travel, period, sprite boxes and palette. Each fish turns on its own phase.
export const shoals=[
  [0,2340,268,150,27,9700,[[56,3,102,53],[129,51,99,51],[86,99,81,39]],'silver'],
  [660,2376,218,122,36,7600,[[92,2,60,24],[148,11,43,21],[40,30,71,27],[133,32,75,28],[7,55,69,24],[94,61,70,27],[64,91,50,22]],'lemon'],
  [750,2920,214,158,24,9200,[[66,0,94,43],[8,40,85,39],[115,64,86,40],[64,93,52,26],[105,129,46,24]],'silver'],
  [927,3158,165,106,38,8200,[[55,12,88,40],[9,56,84,36]],'silver'],
  [1128,3300,300,138,35,11000,[[147,9,93,40],[69,48,110,42],[198,59,71,32],[8,87,111,44],[151,106,66,32]],'blue'],
  [55,3920,180,104,20,9600,[[20,17,75,35],[105,11,71,36],[69,48,69,37]],'blue']
]
// The moving layer uses only transparent pixel sprites. All art faces right.
// Each palette is outline, shadow, midtone, highlight, glint and belly.
const fishColors={
  silver:['#071238','#344285','#7199ed','#94d6ff','#ffffff','#dce8ff'],
  lemon:['#062037','#897321','#eab445','#fff16d','#fffed7','#82cdc4'],
  blue:['#031633','#123778','#2267b9','#57acff','#c5eeff','#4889db']
}
const fishRows=[
  '...........xxxxxx........',
  '........xxxhhhhhaxx......',
  '.......xhhwwwwhhhhaax....',
  '.xx..xxhhhaaaahhhhhhax...',
  '.xhxxaawwwwwwwwwhhwhhax..',
  '.xahhaaaaaaaaaaahwxxhhxx.',
  '..xaamaaaaamaaaahwxxhhbbx',
  '.xahhambbbmmabbbbbbbbbxx.',
  '.xhxxammbbbmmbbbbbbbbx...',
  '.xx..xxammbbbbbbbbxxx....',
  '.......xxxmmmmmmxx.......',
  '..........xxxxxx.........'
]
function fishFrames(kind){
  const palette=fishColors[kind]
  return [-1,0,1].map(flick=>{
    const sprite=surface(25,14),s=sprite.getContext('2d')
    fishRows.forEach((row,y)=>[...row].forEach((cell,x)=>{
      if(cell==='.')return
      s.fillStyle=palette['xmahwb'.indexOf(cell)]
      s.fillRect(x,y+1+(x<4?flick:0),1,1)
    }))
    return sprite
  })
}

// Use the entire original silhouette, including the near-black outline.
// Scan each light ray once. Only unmasked water can supply a background pixel.
function waterPatch(map,[x,y,w,h,,,boxes]){
  const {canvas,ctx,image}=pixels(map,x,y,w,h)
  const rgba=image.data,mask=new Uint8Array(w*h)
  for(const [left,top,width,height] of boxes){
    for(let row=Math.max(0,top-2);row<Math.min(h,top+height+2);row++){
      mask.fill(1,row*w+Math.max(0,left-2),row*w+Math.min(w,left+width+2))
    }
  }
  const slope=y<2600 ? .39 : 0
  const at=(ray,row)=>row*w+ray-Math.round(row*slope)
  const fallback=0 // Open water at the top-left of each source crop.
  for(let ray=0;ray<w+Math.ceil(h*slope);ray++){
    let above=-1,first=-1
    for(let row=0;row<=h;row++){
      const col=ray-Math.round(row*slope)
      const p=at(ray,row),k=4*p
      const inside=row<h&&col>=0&&col<w
      if(inside&&mask[p]){
        if(first<0)first=row
        continue
      }
      // Skip adjacent coral, rock outlines and bubbles when finding anchors.
      if(row<h&&(!inside||rgba[k]>30||rgba[k+2]<(y<2600?110:y>3800?40:68)))continue
      if(first>=0){
        const a=above>=0?4*at(ray,above):inside?k:fallback
        const b=inside?k:a
        for(let v=first;v<row;v++){
          const j=at(ray,v)
          if(ray-Math.round(v*slope)<0||!mask[j])continue
          const f=(v-above)/(row-above)
          for(let channel=0;channel<3;channel++){
            rgba[4*j+channel]=rgba[a+channel]*(1-f)+rgba[b+channel]*f
          }
        }
        first=-1
      }
      above=row
    }
  }
  for(let i=0;i<mask.length;i++)rgba[4*i+3]=mask[i]*255
  ctx.putImageData(image,0,0)
  return canvas
}

export function swim(c,frames,[x,y,,,range,period,boxes],t){
  boxes.forEach(([left,top,width,height],i)=>{
    const a=t*Math.PI*2/period+i*.105
    // All sprites face right by default. The derivative of the horizontal
    // offset gives the heading, including on the return trip.
    const velocity=Math.cos(a)
    const facing=velocity<0?-1:1
    const dx=range*Math.sin(a),dy=Math.sin(a*2+i)*6
    const frame=Math.round(Math.sin(t*.012+i))+1
    c.save()
    c.translate(Math.round(x+left+width/2+dx),Math.round(y+top+height/2+dy))
    c.scale(facing*(.54+.46*Math.tanh(6*Math.abs(velocity))),1)
    c.drawImage(frames[frame],-width/2,-height*.56,width,height*1.12)
    c.restore()
  })
}
function clouds(map){
  // Keep the marble and wing silhouettes intact. Never key the moving cloud
  // out of the architecture or the title, which has its own DOM canvas.
  const back=surface(450,250),b=back.getContext('2d')
  b.fillStyle='#003eea';b.fillRect(0,0,450,250)
  const canvas=surface(450,250),p=canvas.getContext('2d')
  const puffs=[[30,206,33,15],[69,187,42,29],[99,203,54,26],[137,159,43,45],
    [188,111,37,43],[226,92,52,53],[265,115,40,26],[208,161,81,53],
    [304,142,51,42],[349,175,42,28],[281,186,86,42],[176,188,77,43]]
  for(const [offset,color] of [[0,'#8db6f4'],[-9,'#b0cdfc'],[-25,'#dae9ff'],[-36,'#fff']]){
    p.fillStyle=color
    for(const [x,y,rx,ry] of puffs){
      const h=Math.max(4,ry+offset*.64)
      for(let i=-h;i<=h;i+=3){
        const r=Math.round(rx*Math.sqrt(Math.max(0,1-(i/h)**2))/3)*3
        p.fillRect(x-r,Math.round((y+i+offset*.41)/3)*3,2*r,3)
      }
    }
  }
  const skyline=[[0,250],[209,250],[209,231],[202,217],[204,203],[200,196],
    [200,182],[207,179],[235,198],[239,182],[266,156],[275,161],[275,188],
    [265,206],[273,213],[302,207],[312,199],[316,185],[301,182],[286,166],
    [282,131],[290,127],[326,148],[335,138],[369,112],[379,118],[375,154],
    [359,177],[346,182],[356,199],[392,193],[420,195],[450,211]]
  // A second, lower cloud bank passes behind the open sides of the tower.
  const wisp=pixels(map,904,88,193,72)
  const rgba=wisp.image.data
  for(let i=0;i<rgba.length;i+=4){
    if(rgba[i]<100||rgba[i+2]<183||i>=193*4*59&&i/4%193>88&&i/4%193<118)rgba[i+3]=0
  }
  wisp.ctx.putImageData(wisp.image,0,0)
  wisp.ctx.drawImage(wisp.canvas,89,53,28,6,89,59,28,8)
  return (c,t)=>{
    c.save()
    c.beginPath();c.moveTo(0,0)
    for(const [x,y] of skyline)c.lineTo(x,y)
    c.lineTo(450,0);c.clip()
    c.drawImage(back,0,0)
    c.drawImage(canvas,Math.round(25*Math.sin(t*.00035)+28),0,409,250)
    c.restore()
    for(const [x,y,size,drift] of [[-42,711,.48,38],[1325,332,.44,36],[1190,890,.6,50],[-35,991,.59,64]]){
      c.save()
      c.translate(Math.round(x+drift*Math.sin(t*.00049+y)),y)
      c.scale(size,size)
      c.globalAlpha=.82
      c.drawImage(wisp.canvas,0,0)
      c.translate(386,0);c.scale(-1,1)
      c.drawImage(wisp.canvas,0,0)
      c.restore()
    }
  }
}
function glow(c,x,y,r,alpha,color){
  const light=c.createRadialGradient(x,y,0,x,y,r)
  light.addColorStop(0,color);light.addColorStop(1,'transparent')
  c.globalAlpha=alpha;c.fillStyle=light;c.fillRect(x-r,y-r,r*2,r*2)
}
// Open stretches of the painted waterline, measured in logical pixels.
// Keep the ice, stair treads, columns and their contact edges stationary.
const shoreline=[
  [0,1121,44,1127],[44,1127,87,1131],[87,1131,133,1125],
  [177,1139,190,1137],[232,1133,242,1131],[382,1130,391,1128],
  [429,1127,463,1119],[463,1119,501,1116],[501,1116,553,1110],
  [553,1110,610,1106],[610,1106,668,1102],[668,1102,724,1093],
  [667,1079,699,1079],[699,1079,724,1076]
]
function waves(c,map,t){
  // Shift the existing foam by at most 1.5 px.
  c.save()
  for(const [start,a,end,b] of shoreline){
    for(let x=start;x<end;x+=3){
      const w=Math.min(3,end-x)
      const y=Math.round(a+(b-a)*(x-start)/(end-start))
      const phase=x*.054-t*.0015
      const dy=Math.round(2*Math.sin(phase)+Math.sin(x*.097+t*.0011))*.5
      if(!dy)continue
      const h=a<1090?6:10
      c.drawImage(map,x*2,(y-h)*2,w*2,h*4,x,y-h+dy,w,h*2)
    }
  }
  c.restore()
}
function scenery(map){
  let sky
  const water=[],sprites={}
  return (c,t,top,bottom,extended)=>{
    c.save()
    c.scale(.5,.5)
    if(top<540){
      sky??=clouds(map)
      sky(c,t)
    }
    for(const [i,group] of shoals.entries()){
      if(top*2>group[1]+group[3]+8||bottom*2<group[1]-8)continue
      // The wide reef already has clear water behind the eastern school.
      if(!extended||group[0]!==1128){
        water[i]??=waterPatch(map,group)
        c.drawImage(water[i],group[0],group[1])
      }
      const kind=group[7]
      sprites[kind]??=fishFrames(kind)
      swim(c,sprites[kind],group,t)
    }
    c.restore()
    c.save()
    if(top<600){
      // Blossom drifts from the island gardens through the open tower arches.
      for(const [x,y,far] of [[59,195,true],[297,148],[647,326],[99,291],[678,88,true],[75,460,true]]){
        const scale=far ? .5 : 1
        for(let i=0;i<5;i++){
          const u=(t/6400+i/5+x*.009)%1
          const px=Math.round(x+scale*(-43*u+16*Math.sin(u*9+x+i))),py=Math.round(y+scale*154*u)
          // Distant petals travel half as far in the same time. Keep whole pixels.
          if(far){
            c.globalAlpha=.63*Math.sin(u*Math.PI)
            c.fillStyle='#ef87ac';c.fillRect(px,py,2,2)
            c.fillStyle='#ffe3e2';c.fillRect(px+i%2,py,1,1)
            continue
          }
          c.globalAlpha=.9*Math.sin(u*Math.PI)
          c.fillStyle='#da477f';c.fillRect(px,py,4,3)
          c.fillStyle='#ffbbda';c.fillRect(px,py-1,3,2)
          c.fillStyle='#fff2db';c.fillRect(px+(i%2),py,2,1)
        }
      }
      glow(c,346,197,21,.51+.24*Math.sin(t*.004),'#ffdb59')
    }
    if(top<1250&&bottom>1070){
      if(top<1150)waves(c,map,t)
      for(let j=0;j<32;j++){
        const x=(j*131+t*.009)%724,y=1127-48*(x/724)**3+Math.sin(j)*8
        if(x>122&&x<518)continue
        c.globalAlpha=.5+.46*Math.sin(j+t*.004)
        c.fillStyle='#eeffff';c.fillRect(x-5,y,11,1);c.fillRect(x,y-2,1,5)
      }
      glow(c,566,1158,54,.25+.18*Math.sin(t*.002),'#ffdefe')
    }
    for(const [x,y] of [[105,1396],[612,1486],[474,1740],[33,1773],[87,1822],
      [565,1806],[190,1920],[155,2076],[215,2104],[651,2070],[447,2009]]){
      if(y<top-60||y>bottom+60)continue
      const pulse=.5+.5*Math.sin(t*.002+x)
      glow(c,x,y,32+pulse*18,.21+pulse*.32,y<1500?'#ffdbfb':'#3cffff')
      for(let j=0;j<5;j++){
        const u=(j/5+t*.00032+x)%1
        c.globalAlpha=Math.sin(Math.PI*u)
        c.fillStyle='#d2ffff';c.fillRect(x+14*Math.sin(j+x+3*u),y-u*44,2,2)
      }
    }
    c.restore()
  }
}
export function mountWorld(canvas){
  const c=canvas.getContext('2d'),map=new Image(),sheet=new Image(),plate=new Image()
  map.src='./map.webp?v=032';sheet.src='./mage.webp?v=051';plate.src='./village.webp?v=051'
  const ambient=scenery(map)
  const sprite=document.querySelector('#sprite')
  let horizon,cameraX,cameraY,lastTime=0
  const draw=(depth,t,reduce,animation,sceneTime=t)=>{
    if(!map.naturalWidth||!sheet.naturalWidth)return
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    const dpr=Math.min(devicePixelRatio,2)
    const hit=animation?.gain>0&&!reduce?animation:null
    const focus=hit?smooth((hit.elapsed+hit.windup)/680)*(1-smooth((hit.elapsed-hit.duration)/780)):0
    const baseZoom=sceneryScale*.9*Math.max(Math.min(w/724,2,h/422),Math.min(h/535,2.5))
    const zoom=baseZoom*(1+focus*(.1+.046*(hit?.tier||0)))
    const width=w/zoom,height=h/zoom
    const p=routeAt(depth)
    const moving=animation?.moving
    const dt=Math.min(t-lastTime,100)
    lastTime=t
    const ease=animation&&!animation.snap?1-Math.exp(-dt/115):1
    const targetX=width>724?(724-width)/2:Math.max(0,Math.min(724-width,p.x-width*.5))
    const targetY=Math.max(0,p.y-height*.395)
    cameraX=cameraX==null?targetX:cameraX+(targetX-cameraX)*ease
    cameraY=cameraY==null?targetY:cameraY+(targetY-cameraY)*ease
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    }
    const s=zoom*dpr
    c.setTransform(s,0,0,s,Math.round(-cameraX*s),Math.round(-cameraY*s))
    c.fillStyle='#061939';c.fillRect(cameraX-1,0,width+2,3000)
    c.imageSmoothingEnabled=false
    c.drawImage(map,0,0,724,2172)
    // Side plates include narrow transparent overlaps following the original
    // terrain. Keep the stairs on their native grid, independent of width.
    const wide=w/baseZoom>724.01||cameraX<-.01||cameraX+width>724.01
    if(wide){
      if(!horizon){
        horizon=new Image()
        horizon.src='./horizon.webp?v=057'
      }
      if(horizon.naturalWidth){
        const extra=Math.max(0,-cameraX-557,cameraX+width-1281)
        c.drawImage(horizon,0,0,740,2172,-558,0,740,2172)
        c.drawImage(horizon,740,0,740,2172,542,0,740,2172)
        // Only the far ends expand on screens wider than the full panorama.
        if(extra){
          c.drawImage(horizon,0,0,240,2172,-558-extra,0,240+extra,2172)
          c.drawImage(horizon,1240,0,240,2172,1042,0,240+extra,2172)
        }
      }
    }
    ambient(c,sceneTime,cameraY,cameraY+height,wide&&horizon?.naturalWidth)
    if(cameraY<900&&cameraY+height>600)village(c,map,plate,sceneTime)
    if(cameraY+height>2070){
      const fade=c.createLinearGradient(0,2070,0,2172)
      fade.addColorStop(0,"#06193900");fade.addColorStop(1,"#061939")
      c.fillStyle=fade;c.fillRect(cameraX-1,2070,width+2,104)
    }

    const time=reduce&&!moving?0:animation?.clock??t
    currents(c,sceneTime,cameraY,height)
    if(hit)effects(c,hit,p)
    traveler(c,sheet,p,time,moving,!reduce&&depth===7000?animation?.victoryMs:undefined)
    c.globalAlpha=moving?.84:.43
    for(const [x,y,w,h] of masks[p.mode]||[])c.drawImage(map,x*2,y*2,w*2,h*2,x,y,w,h)
    c.globalAlpha=1
    air(c,sceneTime,cameraY,height,p)
    motes(c,sceneTime,cameraX,cameraY,width,height)
    sprite.style.left=(p.x-cameraX)*zoom+'px'
    sprite.style.top=(p.y-cameraY-28/sceneryScale)*zoom+'px'
  }
  draw.ready=()=>Boolean(map.naturalWidth&&sheet.naturalWidth)
  return draw
}
