// Boot contacts use logical pixels. The map atlas is drawn at twice this density.
// A waypoint may fix a depth. Between these marks, follow arc length.
const points=[
  [437,277,0],[468,285],[503,297],[528,312],[547,330],[557,350],[549,367],[528,384],[505,392,200],
  [475,403],[426,420],[381,436],[340,455],[298,474],[257,484,350],
  [257,581,430,'climb'],[355,581,495],[438,581,545,'rear'],
  [482,581,595,'rear'],[541,581,640,'rear'],[535,598,null,'rear'],[503,621],[476,641],
  [437,654],[386,672],[337,690],[294,710],[252,724,840],[232,734],
  [255,741,null,'inner'],[298,748,null,'inner'],[347,755,null,'inner'],[394,763,null,'inner'],
  [444,772,null,'inner'],[477,776,null,'inner'],[509,789,null,'inner'],[520,807,1040],
  [501,826],[474,841],[427,862],[378,886],[320,909],[277,932],[236,960],
  [211,987],[204,1018],[217,1034],[272,1054],[328,1073],[354,1089],[346,1108],[325,1126,3000],
  [295,1145],[250,1173],[204,1200],[175,1225],[171,1248],[185,1263],
  [246,1273],[256,1283],[269,1293],[375,1303],[408,1314,null,'swim'],[419,1349,null,'swim'],[393,1382,null,'swim'],
  [355,1395],[309,1418],[275,1448],[262,1473],[280,1495],[330,1511],[375,1526],
  [408,1548],[409,1575,6000],[379,1602],[340,1639],[391,1650],[433,1675],
  [456,1693],[410,1714],[364,1738],[309,1756],[252,1787],
  [190,1826,null,'swim'],[127,1862,null,'swim'],[102,1918,null,'swim'],[151,1966,null,'swim'],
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
function sample(key,value){
  const i=route.findIndex((r,i)=>i&&r[key]>=value)
  const b=route[i<0?route.length-1:i],a=route[i<0?route.length-2:i-1]
  const u=Math.min(1,Math.max(0,(value-a[key])/(b[key]-a[key])))
  const lerp=k=>a[k]+(b[k]-a[k])*u
  const jump=b.mode==='jump'
  const lift=jump?4*u*(1-u)*25:0
  return {x:lerp('x'),y:lerp('y')-lift,depth:lerp('depth'),distance:lerp('distance'),
    mode:b.mode,dir:b.x<a.x?-1:1,jump,u}
}
export const routeAt=m=>sample('depth',m)
export const atDistance=d=>sample('distance',d)

// Foreground cutouts are painted from the very same map after the traveler.
// Only the rear section of each spiral passes behind the columns.
const masks={
  rear:[[425,515,29,68],[508,500,27,83]],
  inner:[[432,727,29,97]]
}
const frames=[
  [180,288],[493,288],[788,266],[1105,288],
  [170,605],[482,604],[799,605],[1112,605],
  [163,918],[474,918],[789,918],[1101,918],
  [170,1206],[479,1206],[798,1206],[1107,1206]
]
function traveler(c,sheet,p,time,moving){
  const swim=p.mode==='swim', climb=p.mode==='climb'
  const beat=Math.floor(swim?time/130:p.distance/(climb?8:16))%4
  const walk=moving&&!climb&&!swim&&!p.jump
  const pose=swim?12+beat:climb?8+beat:p.jump&&moving?(p.u<.5?2:3):walk?4+beat:time%3900>3750?1:0
  const [cx,feet]=frames[pose]
  const flip=climb?(beat<2?1:-1):p.dir
  const h=swim?239:285,w=swim?260:232
  const scale=54/285
  c.save()
  c.translate(p.x,p.y+1)
  if(!climb&&!swim&&!p.jump){
    const shadow=c.createRadialGradient(0,0,1,0,0,15)
    shadow.addColorStop(0,"#18122d94");shadow.addColorStop(1,"#18122d00")
    c.save();c.scale(1,.22);c.fillStyle=shadow
    c.fillRect(-16,-16,32,32);c.restore()
  }
  c.scale(flip,1)
  if(swim)c.translate(0,Math.sin(time*.006)*3)
  if(walk)c.translate(0,beat%2?0:1)
  c.shadowColor="#18142f55";c.shadowBlur=2;c.shadowOffsetY=1
  c.drawImage(sheet,(cx-w/2)*768/1254,(feet-h+4)*768/1254,w*768/1254,h*768/1254,
    -w*scale/2,-(h-4)*scale,w*scale,h*scale)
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
export function mountWorld(canvas){
  const c=canvas.getContext('2d'),map=new Image(),sheet=new Image()
  map.src='./map.webp?v=032';sheet.src='./mage.webp?v=030'
  const sprite=document.querySelector('#sprite')
  let cameraX,cameraY,lastTime=0
  return (depth,t,reduce,animation)=>{
    if(!map.naturalWidth||!sheet.naturalWidth)return
    const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio,2)
    const zoom=Math.max(w/724,h/535)
    const width=w/zoom,height=h/zoom
    const p=routeAt(depth)
    const moving=animation&&t>animation.time&&t<animation.time+animation.duration&&!reduce
    const dt=Math.min(t-lastTime,100)
    lastTime=t
    const ease=animation&&!reduce&&t>animation.time?1-Math.exp(-dt/85):1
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
    c.drawImage(map,0,0,724,2172)
    if(cameraY+height>2070){
      const fade=c.createLinearGradient(0,2070,0,2172)
      fade.addColorStop(0,"#06193900");fade.addColorStop(1,"#061939")
      c.fillStyle=fade;c.fillRect(0,2070,724,104)
    }

    const time=reduce?0:t
    currents(c,time,cameraY,height)
    traveler(c,sheet,p,time,moving)
    c.globalAlpha=moving?.84:.43
    for(const [x,y,w,h] of masks[p.mode]||[])c.drawImage(map,x*2,y*2,w*2,h*2,x,y,w,h)
    c.globalAlpha=1
    air(c,time,cameraY,height,p)
    motes(c,time,cameraX,cameraY,width,height)
    sprite.style.left=(p.x-cameraX)*zoom+'px'
    sprite.style.top=(p.y-cameraY-26)*zoom+'px'
  }
}
