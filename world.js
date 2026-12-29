// Coordinates are boot contacts in the 724 × 2172 spiral illustration.
// A waypoint may fix a depth. Between these marks, follow arc length.
const points=[
  [444,277,0],[479,290],[512,307],[547,334],[554,351],[541,376],[508,397,200],
  [465,407],[413,424],[360,445],[309,463],[281,481],[256,486,350],
  [256,567,420,'climb'],[306,576,475,'jump'],
  [345,578],[393,590],[433,593,545,'rear'],[470,556,575,'leap'],
  [482,559,595,'rear'],[544,580,640,'rear'],[540,600],[509,618],[475,641],
  [426,659],[362,683],[313,706],[281,727,840],[264,746],
  [309,752,null,'inner'],[365,761,null,'inner'],[417,770,null,'inner'],
  [467,776,null,'inner'],[509,789,null,'inner'],[527,805,1040,'inner'],
  [508,826],[470,849],[418,869],[363,894],[309,917],[269,940],[226,971],
  [202,1006],[207,1030],[247,1046],[301,1065],[352,1082],[361,1100],[348,1117,3000],
  [306,1140],[257,1164],[216,1196],[180,1221],[170,1251],[186,1270],
  [280,1293],[375,1300],[412,1354,null,'swim'],[387,1381,null,'swim'],
  [350,1396],[299,1420],[267,1444],[263,1473],[288,1499],[352,1515],
  [406,1542],[413,1573,6000],[381,1605],[341,1634],[393,1649],[451,1679],
  [466,1695],[401,1717],[348,1740],[273,1763],[228,1788],
  [168,1843,null,'swim'],[142,1914,null,'swim'],[149,1968,null,'swim'],
  [200,1995],[265,2020],[301,2048],[262,2071],[317,2091],[362,2098],
  [404,2065],[421,2040,7000]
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
  const jump=b.mode==='jump'||b.mode==='leap'
  const lift=jump?4*u*(1-u)*25:0
  return {x:lerp('x'),y:lerp('y')-lift,depth:lerp('depth'),distance:lerp('distance'),
    mode:b.mode,dir:b.x<a.x?-1:1,jump,u}
}
export const routeAt=m=>sample('depth',m)
export const atDistance=d=>sample('distance',d)

// Foreground cutouts are painted from the very same map after the traveler.
// Only the rear section of each spiral passes behind the columns.
const masks={
  rear:[[421,490,34,20],[424,507,28,132],[508,473,27,122],[503,588,34,17]],
  inner:[[427,679,37,20],[432,692,27,160],[430,837,30,16],]
}
const frames=[
  [180,288],[493,288],[788,266],[1105,288],
  [170,605],[482,604],[799,605],[1112,605],
  [163,918],[474,918],[789,918],[1101,918],
  [170,1206],[479,1206],[798,1206],[1107,1206]
]
function traveler(c,sheet,p,time,moving){
  const swim=p.mode==='swim', climb=p.mode==='climb'
  const beat=Math.floor(time/94)%4
  const walk=moving&&!climb&&!swim&&!p.jump
  const pose=swim?12+beat:climb?8+beat:p.jump&&moving?(p.u<.5?2:3):walk?4+beat:time%3900>3750?1:0
  const [cx,feet]=frames[pose]
  const flip=climb?(beat<2?1:-1):p.dir
  const h=swim?239:285,w=swim?260:232
  const scale=54/285
  c.save()
  c.translate(p.x,p.y)
  if(!climb&&!swim&&!p.jump){
    c.fillStyle='#19112c70'
    c.beginPath();c.ellipse(0,0,16,3,0,0,7);c.fill()
  }
  c.scale(flip,1)
  if(swim)c.translate(0,Math.sin(time*.006)*3)
  if(walk)c.translate(0,-1*Math.sin(time/60)**2*1.8)
  c.shadowColor='#fff9c9';c.shadowBlur=5
  c.drawImage(sheet,(cx-w/2)*768/1254,(feet-h+4)*768/1254,w*768/1254,h*768/1254,
    -w*scale/2,-(h-4)*scale,w*scale,h*scale)
  c.restore()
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
// Continue the hidden landing in the same masonry, recessed into the tower.
// A shallow flight turns behind the pillar. Draw its risers back to front
// so the curved stair edge joins the painted steps on both ends.
function landing(c,map){
  c.save()
  c.lineJoin='round'
  c.lineWidth=.9
  function face(color,pts){
    c.beginPath()
    for(const [x,y] of pts)c.lineTo(x,y)
    c.closePath()
    c.fillStyle=color;c.fill()
    c.strokeStyle='#302c46';c.stroke()
  }
  for(let i=0;i<8;i++){
    const x=265+i*23,y=742+i*4
    const shade=['#69617a','#81778a','#8b8292'][i%3]
    face(shade,[[x,y+5],[x+25,y+5],[x+25,y+19],[x+1,y+16]])
    face('#b2a7a6',[[x+1,y+6],[x+7,y],[x+32,y],[x+25,y+6]])
    c.fillStyle='#e8d9c2'
    c.fillRect(x+3,y+4,21,1.4)
    c.fillStyle='#ffffff33'
    c.fillRect(x+2,y+7,2,8)
    c.fillStyle='#251c3a66'
    c.fillRect(x+5,y+16,16,1)
  }
  c.restore()
  c.drawImage(map,432,721,27,88,432,721,27,88)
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
  map.src='./map.webp?v=030';sheet.src='./mage.webp?v=030'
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
    c.setTransform(s,0,0,s,-cameraX*s,-cameraY*s)
    c.fillStyle='#061939';c.fillRect(0,0,724,3000)
    c.drawImage(map,0,0)
    if(cameraY+height>2070){
      const fade=c.createLinearGradient(0,2070,0,2172)
      fade.addColorStop(0,"#06193900");fade.addColorStop(1,"#061939")
      c.fillStyle=fade;c.fillRect(0,2070,724,104)
    }
    if(cameraY<800&&cameraY+height>730)landing(c,map)
    const time=reduce?0:t
    traveler(c,sheet,p,time,moving)
    c.globalAlpha=moving?.87:.48
    for(const rect of masks[p.mode==='leap'?'rear':p.mode]||[])c.drawImage(map,...rect,...rect)
    c.globalAlpha=1
    air(c,time,cameraY,height,p)
    motes(c,time,cameraX,cameraY,width,height)
    sprite.style.left=(p.x-cameraX)*zoom+'px'
    sprite.style.top=(p.y-cameraY-26)*zoom+'px'
  }
}
