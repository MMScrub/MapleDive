// Boot contacts use logical pixels. The map atlas is drawn at twice this density.
// A waypoint may fix a depth. Between these marks, follow arc length.
const points=[
  [437,277,0],[468,285],[503,297],[528,312],[547,330],[557,350],[549,367],[528,384],[505,392,200],
  [475,403],[426,420],[381,436],[340,455],[298,474],[257,484,350],
  [257,581,430,'climb'],[355,581,495],[438,581,545,'rear'],
  [482,581,595,'rear'],[541,581,640,'rear'],[535,598,null,'rear'],[503,621],[476,641],
  [437,654],[386,672],[337,690],[294,710],[252,724,840],[232,734],
  [255,741,null,'inner'],[298,748,null,'inner'],[347,755,null,'inner'],[394,763,null,'inner'],
  [444,775,null,'inner'],[477,782,null,'inner'],[509,791,null,'inner'],[520,807,1040],
  [501,826],[474,841],[427,862],[378,886],[320,909],[277,932],[236,960],
  [211,987],[204,1018],[217,1034],[272,1054],[328,1073],[354,1089],[346,1108],[325,1126,3000],
  [295,1145],[250,1173],[204,1200],[175,1225],[171,1248],[185,1263],
  [246,1273],[256,1283],[269,1293],[375,1303],[408,1314,null,'swim'],[419,1349,null,'swim'],[393,1382,null,'swim'],
  [355,1395],[309,1418],[275,1448],[262,1473],[280,1495],[330,1511],[375,1526],
  [408,1548],[409,1575,6000],[379,1602],[340,1639],[391,1650],[433,1675],
  [456,1693],[410,1714],[364,1738],[309,1756],[252,1787],
  [205,1820],[161,1825],[120,1841],[79,1854],[61,1881,null,'swim'],[83,1920,null,'swim'],[151,1966,null,'swim'],
  [183,1991],[233,2017],[290,2045],[354,2068],[393,2062],[411,2049],[421,2035,7000]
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
let elapsed=0
const bends=[]
const ladder=route.find(r=>r.mode==='climb')
for(let i=0;i<route.length;i++){
  const a=route[i-1],b=route[i],next=route[i+1]
  const speed=b.mode==='climb'?76:b.mode==='swim'?104:166
  if(a)elapsed+=1000*(b.distance-a.distance)/speed
  b.ms=elapsed
  if(a&&next&&b.mode!=='swim'&&next.mode!=='swim'&&(b.x-a.x)*(next.x-b.x)<0){
    const rear=b.x<a.x&&b.y<900
    bends.push({distance:b.distance,poses:rear?[28,29,30,31,24]:
      b.x>a.x?[24,25,26,27,28]:[28,27,26,25,24]})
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
  if(l&&r&&m.mode!=='climb'&&r.mode!=='climb'){
    const before=m.distance-l.distance,after=r.distance-m.distance
    const radius=Math.min(before*.5,after*.5,14)
    const delta=distance-m.distance
    if(Math.abs(delta)<radius){
      const t=(delta+radius)/(2*radius)
      const curve=k=>m[k]+(l[k]-m[k])*radius/before*(1-t)**2+(r[k]-m[k])*radius/after*t*t
      x=curve('x');y=curve('y')
    }
  }
  return {x,y,depth:lerp('depth'),distance,ms:lerp('ms'),mode:b.mode,dir:b.x<a.x?-1:1,u}
}
export const routeAt=m=>sample('depth',m)
export const atDistance=d=>sample('distance',d)

const masks={
  rear:[[425,515,29,68],[508,500,27,83]],
  inner:[[432,727,29,97]]
}
export function poseAt(p,time,moving){
  if(p.mode==='swim')return 12+Math.floor(time/105)%4
  if(p.mode==='climb')return 8+Math.floor(p.distance/8)%4
  if(!moving)return time%3900>3750?1:0
  const turn=bends.find(b=>Math.abs(b.distance-p.distance)<26)
  if(turn)return turn.poses[Math.min(4,Math.floor((p.distance-turn.distance+26)*5/52))]

  if(p.distance<ladder.distance&&ladder.distance-p.distance<114)return 29
  if(p.distance>ladder.distance&&p.distance-ladder.distance<15)return 31
  return 16+Math.floor(p.distance/8)%8
}
function traveler(c,sheet,p,time,moving){
  const swim=p.mode==='swim',climb=p.mode==='climb'
  const pose=poseAt(p,time,moving)
  const flip=pose>=24?1:climb?(pose<10?1:-1):p.dir
  const phase=(p.distance%32)/32
  const lift=swim?3*Math.sin(time*.006):climb?0:moving?Math.max(0,Math.cos((phase-.1)*Math.PI*2))*2:0
  c.save()
  c.translate(Math.round(p.x*2)/2,Math.round(p.y*2)/2+1)
  if(!climb&&!swim){
    const shadow=c.createRadialGradient(0,0,1,0,0,15)
    shadow.addColorStop(0,'#18122d94');shadow.addColorStop(1,'#18122d00')
    c.save();c.scale(1,.22);c.fillStyle=shadow
    c.fillRect(-16,-16,32,32);c.restore()
  }
  c.scale(flip,1)
  c.drawImage(sheet,pose%8*128,Math.floor(pose/8)*128,128,128,-32,-60-Math.round(lift),64,64)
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
  // Wind carries the smoke away from the stairway. Each flue has its own phase.
  for(const [x,y,wind,size] of [[250,202,1,1],[1154,427,-1,.68],[1247,411,-1,.52]]){
    for(let i=8;i>=0;i--){
      const u=(t/3900+x*.017+i/9)%1
      const px=x+wind*size*(88*u*u+10*Math.sin(9*u+t*.001)*u)
      const py=y-size*131*u
      const r=size*(8+20*u)
      c.globalAlpha=.85*(1-u)**1.25
      for(const [dy,color] of [[3,'#8a8ab4'],[0,'#fff9fa']]){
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
export function mountWorld(canvas){
  const c=canvas.getContext('2d'),map=new Image(),sheet=new Image(),plate=new Image()
  map.src='./map.webp?v=032';sheet.src='./mage.webp?v=051';plate.src='./village.webp?v=051'
  const sprite=document.querySelector('#sprite')
  let cameraX,cameraY,lastTime=0
  const draw=(depth,t,reduce,animation)=>{
    if(!map.naturalWidth||!sheet.naturalWidth)return
    const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio,2)
    const hit=animation?.gain>0&&!reduce?animation:null
    const focus=hit?smooth((hit.elapsed+hit.windup)/680)*(1-smooth((hit.elapsed-hit.duration)/780)):0
    const zoom=Math.max(w/724,h/535)*(1+focus*(.1+.046*(hit?.tier||0)))
    const width=w/zoom,height=h/zoom
    const p=routeAt(depth)
    const moving=animation?.moving
    const dt=Math.min(t-lastTime,100)
    lastTime=t
    const ease=animation&&!animation.snap?1-Math.exp(-dt/115):1
    const targetX=Math.max(0,Math.min(724-width,p.x-width*.5))
    const targetY=Math.max(0,p.y-height*.395)
    cameraX=cameraX==null?targetX:cameraX+(targetX-cameraX)*ease
    cameraY=cameraY==null?targetY:cameraY+(targetY-cameraY)*ease
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    }
    const s=zoom*dpr
    c.setTransform(s,0,0,s,Math.round(-cameraX*s),Math.round(-cameraY*s))
    c.fillStyle='#061939';c.fillRect(0,0,724,3000)
    c.imageSmoothingEnabled=false
    c.drawImage(map,0,0,724,2172)
    if(cameraY<900&&cameraY+height>600)village(c,map,plate,reduce?0:t)
    if(cameraY+height>2070){
      const fade=c.createLinearGradient(0,2070,0,2172)
      fade.addColorStop(0,"#06193900");fade.addColorStop(1,"#061939")
      c.fillStyle=fade;c.fillRect(0,2070,724,104)
    }

    const time=reduce&&!moving?0:animation?.clock??t
    currents(c,time,cameraY,height)
    if(hit)effects(c,hit,p)
    traveler(c,sheet,p,time,moving)
    c.globalAlpha=moving?.84:.43
    for(const [x,y,w,h] of masks[p.mode]||[])c.drawImage(map,x*2,y*2,w*2,h*2,x,y,w,h)
    c.globalAlpha=1
    air(c,time,cameraY,height,p)
    motes(c,time,cameraX,cameraY,width,height)
    sprite.style.left=(p.x-cameraX)*zoom+'px'
    sprite.style.top=(p.y-cameraY-26)*zoom+'px'
  }
  draw.ready=()=>Boolean(map.naturalWidth&&sheet.naturalWidth)
  return draw
}
