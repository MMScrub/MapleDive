// All sprites and scenery are drawn on a low-resolution grid. Landscapes are
// cached by biome, so only layer placement and particles run on every frame.
const zones = [
  // sky top, horizon, distant, midground, shadow, rock, rock light, moss, sunlit, accent
  ['4799e9','dbfbff','89cdd4','54b4ac','422936','92503e','c57848','589229','b5e644','ffcd48'],
  ['084855','afff9b','53b785','26876b','282538','624238','985838','318343','8dd936','fff778'],
  ['212242','a8d1bf','51898e','30626d','201a35','3f3d53','70616b','26716a','7fb160','b7ffad'],
  ['2a183d','f7aa6c','a35458','703951','21172d','573143','90494b','963c3d','fe923e','fff675'],
  ['150d27','ae7cc0','543979','402455','160f24','312440','5b4565','683ca0','bf72ef','e9baff'],
  ['234689','e0fcff','7faacc','5378b2','19274e','33548a','5f90c9','89dcfa','f3ffff','e9ffff'],
  ['300f29','ff6e1c','b33222','6d2531','201324','442530','744037','eb5012','ffcd43','fff573'],
  ['048db7','082047','095180','103568','121837','243469','225682','08999a','41e6b2','71ffec']
].map(row=>row.map(c=>'#'+c))

function rng(seed) {
  return (min,max)=> {
    seed = (Math.imul(1664525,seed)+1013904223)>>>0
    return min+Math.floor((max-min+1)*seed/4294967296)
  }
}

function landscape(zone,w,front) {
  const canvas=document.createElement('canvas')
  canvas.width=w
  canvas.height=300
  const ctx=canvas.getContext('2d')
  const rand=rng(83+zone*12+Number(front))
  const [sky,haze,far,near,ink,rock,light,moss,leaf,glint]=zones[zone]
  const forest=zone<3, water=zone===7, frost=zone===5
  const box=(x,y,a,b,c)=>{
    ctx.fillStyle=c
    ctx.fillRect(Math.floor(x),Math.floor(y),Math.round(a),Math.round(b))
  }
  function oval(x,y,a,b,c) {
    for(let j=-b;j<=b;j++){
      const span=Math.round(a*Math.sqrt(1-j*j/(b+.25)**2))
      box(x-span,y+j,span*2+1,1,c)
    }
  }
  function line(x,y,X,Y,c,size=1){
    const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
    for(let i=0;i<=n;i++)box(x+(X-x)*i/n,y+(Y-y)*i/n,size,size,c)
  }
  function cloud(x,y,s){
    const p=Array.from({length:12},()=>[x+rand(-s,s),rand(4,13)])
    for(const [d,c] of [[3,'#a4ddf6'],[1,'#dbf6ff'],[0,'#fffff7']]){
      for(const [u,r] of p)oval(u,y+d-r/2,r+2,r,c)
      box(x-s,y+d,s*2,3,c)
    }
    box(x+s+15,y,10,1,'#fff')
    box(x-s-20,y+5,s,1,'#ebfaff')
  }
  function fir(x,y,h,c){
    box(x-1,y-h,3,h,c)
    for(let i=0;i<5;i++){
      for(let j=0;j<h/4;j++){
        const b=Math.round((j+i)*.65)
        box(x-b,y-h+i*h/6+j,b*2+1,1,c)
      }
    }
  }
  function chain(x,y,h,c){
    for(let j=0;j<h;j+=5){
      box(x,y+j,1,3,c)
      box(x-1,y+j+2,3,3,c)
      box(x,y+j+3,1,1,rock)
    }
  }
  if(!front){
    for(let y=0;y<300;y+=3){
      const t=Math.min(1,y/164)
      const channels=[1,3,5].map(i=>Math.round(parseInt(sky.slice(i,i+2),16)*(1-t)+parseInt(haze.slice(i,i+2),16)*t))
      box(0,y,w,3,'rgb('+channels.join(',')+')')
    }
    if(!zone){
      for(let x=0;x<w+40;x+=rand(46,84))cloud(x,rand(52,88),rand(11,31))
      for(let x=0;x<w+40;x+=43)cloud(x,rand(118,137),32)
      for(let i=0;i<5;i++){
        const x=rand(w*.32,w*.68),y=rand(60,86)
        line(x-3,y,x,y+2,far)
        line(x,y+2,x+3,y,far)
      }
    }
    if(water){
      for(let i=0;i<w;i+=rand(17,67)){
        const b=rand(8,23)
        for(let y=0;y<148;y++)
          box(i-y*.46,y,b+y*.12,1,'rgba(169,255,249,'+((148-y)/1400)+')')
      }
    }
    for(const [k,c] of [far,near].entries()){
      for(let x=-10;x<w+32;x+=rand(10,32)){
        const y=rand(118,148)+k*22
        if(zone===1||zone===2){
          const b=rand(5,17)
          box(x,0,b,180,c)
          line(x,95,x+35,48,c,b/2)
          for(let j=0;j<8;j++)oval(x+rand(-22,22),rand(0,54),rand(9,23),rand(8,25),c)
          for(let j=0;j<5;j++)oval(x+rand(-12,12),y,rand(10,24),17,c)
        }else if(!zone||frost){
          const h=rand(22,60)
          for(let j=0;j<h;j++){
            const b=Math.floor(Math.sqrt(j*h)*.78)
            box(x-b,y+j-h,b*2+2,1,c)
            if(frost&&j<h/4)box(x-b,y+j-h,b*2+2,1,k?'#aaceef':'#c4e6f5')
          }
          if(!zone)oval(x,y-h+6,9,5,k?'#77c6aa':'#b1e0d4')
          box(x-h*.72,y,h*1.46,152,c)
          if(k)fir(x,y+19,rand(26,55),c)
        }else{
          const b=rand(6,19)
          for(let j=0;j<70;j++){
            box(x-j*b/60,y+j-70,b*j/30+2,2,c)
            if(!water)box(x-j*b/60,72-j,b*j/30+2,2,c)
          }
          if(zone===6){
            box(x,y-66,4,144,c)
            box(x-32,y-45,64,4,c)
            line(x,y-29,x+14,y-45,c,2)
          }
          if(water)for(let j=0;j<5;j++)line(x,y,x+rand(-14,14),y-rand(22,70),c,3)
        }
        box(x-19,y,39,155,c)
      }
    }
    if(!zone){
      for(let y=135;y<300;y++){
        const b=Math.floor(w*.5+Math.sin(y*.064)*10)
        const r=Math.floor((y-125)*.62)
        box(0,y,w,1,y<150?'#9ed94b':'#97cf38')
        box(b-r,y,r*2,1,'#f7d37a')
        for(let j=0;j<w/40;j++)box(rand(0,w),y,rand(1,6),1,'#fffbc847')
      }
    }
    return canvas
  }

  function crystal(x,y,h,s,c,d){
    for(let j=0;j<h;j++){
      const a=Math.round(x+s*j/h)
      const r=Math.floor(Math.min(h*.17,(h-j)*.46))
      box(a-r,y-j,r*2+1,1,c)
      box(a-r,y-j,r,1,d)
      box(a-r,y-j,1,1,glint)
    }
  }
  function mushroom(x,y,r,house=false){
    const trim='#653035',cream='#fff4bc'
    const h=Math.round(r*1.36)
    const b=Math.ceil(r*.61)
    if(!house){
      oval(x,y-Math.ceil(h*.46),b,Math.ceil(h*.47),trim)
      oval(x,y-Math.ceil(h*.46),Math.max(1,b-1),Math.ceil(h*.47)-1,'#e9aa56')
      oval(x-1,y-Math.ceil(h*.46),Math.max(1,b-2),Math.ceil(h*.47)-2,cream)
    }else{
    box(x-b-1,y-h,b*2+3,h,trim)
    box(x-b,y-h,b*2+1,h-1,'#d99850')
    box(x-b+2,y-h,b*2-3,h-3,cream)

      const a=Math.round(r*.22)
      box(x+a,y-h-r,a+1,r,trim)
      box(x+a+1,y-h-r,a-1,r,'#c75433')
      box(x+a-1,y-h-r,a+4,3,trim)
      for(let j=1;j<4;j++)oval(x+a+j*2,y-h-r-j*4,j+1,j,'#ffffffb0')
      oval(x,y-a*2,a+1,a+1,trim)
      box(x-a-1,y-a*2,a*2+3,a*2,trim)
      oval(x,y-a*2,a-1,a-1,'#9c4e2c')
      box(x-a+1,y-a*2,a*2-1,a*2-1,'#9c4e2c')
      for(let j=1;j<a*2-1;j+=3)box(x-a+j,y-a*2,1,a*2-1,'#ce7232')
      box(x+a-3,y-a,2,2,glint)
      for(const s of [-1,1]){
        const u=x+s*(a+Math.floor(a*.84)),v=y-a*2
        oval(u,v,a-1,a,trim)
        oval(u,v,a-2,a-1,'#ffcc46')
        box(u-a+2,v,a*2-3,1,trim)
        box(u,v-a+1,1,a*2-2,trim)
        box(u-a,v+a,2*a+1,2,'#9c4e2c')
      }
    }
    const v=y-h+Math.round(r*.31)
    oval(x,v,r,Math.ceil(r*.27),trim)
    oval(x,v,r-1,Math.ceil(r*.21),'#ffbd63')
    const cap=Math.round(r*.84)
    for(let j=0;j<=cap;j++){
      const a=Math.round(r*Math.sqrt(1-(j/(cap+.35))**2))
      box(x-a,v-j,a*2+1,1,trim)
      if(j&&a>1)box(x-a+1,v-j,a*2-1,1,j<cap*.22?'#cf4024':j<cap*.61?'#fc6421':'#ff9028')
      if(j>1&&a>4)box(x-a+2,v-j,2,1,'#ffbc36')
    }
    for(const [i,j,k] of [[-.54,.48,.18],[.07,.29,.18],[.46,.58,.13],[-.07,.68,.08],[.77,.23,.09]]){
      oval(x+Math.round(i*r),v-Math.round(j*r),Math.round(k*r),Math.round(k*r*.85),cream)
    }
  }
  function foliage(x,y,r){
    const shades=zone===0?['#175449','#228240','#59b529','#a0db33','#d5f85a']:
      zone===1?['#123d3a','#126044','#23853d','#60b935','#c5ec55']:
        ['#15283e','#174049','#215354','#347568','#659e68']
    const lumps=Array.from({length:14},()=>[x+rand(-r,r),y+rand(-r/2,r/2),rand(4,Math.max(5,r*.62))])
    shades.forEach((c,k)=>{
      for(const [a,b,s] of lumps){
        oval(a-k,b-k*2,k===4?2:s,k===4?1:Math.ceil(s*.83),c)
      }
    })
    for(let j=0;j<r*2;j++)box(x+rand(-r,r),y+rand(-r/2,r/2)-3,rand(1,3),2,shades[rand(1,4)])
  }
  function cliff(x,y,len) {
    let offset=0
    for(let j=y;j<300;j+=9){
      offset=Math.max(-5,Math.min(5,offset+rand(-2,2)))
      box(x-offset,j,len+offset*2,10,ink)
      for(let i=x-offset+2;i<x+len+offset-7;){
        const a=Math.min(rand(7,19),x+len+offset-i-1)
        box(i,j,a-1,8,rock)
        box(i+1,j,a-3,1,light)
        box(i,j+1,1,rand(2,5),light)
        box(i+rand(1,4),j+rand(2,6),2,1,light)
        i+=a
      }
    }
    box(x-2,y-2,len+4,6,moss)
    for(let i=x;i<x+len;i+=4){
      const b=rand(3,8)
      oval(i,y+1,4,b,moss)
      oval(i-1,y-2,4,rand(2,4),leaf)
      box(i-2,y-4,3,1,glint)
      if(forest&&rand(0,2)===0){
        const j=y-rand(7,12)
        box(i,j,1,y-j-3,moss)
        box(i-2,j+3,2,1,moss)
        oval(i,j,2,2,['#fff7cc','#ff7883','#fff'][rand(0,2)])
        box(i,j,1,1,'#ffae18')
      }
      if(frost&&rand(0,2))line(i,y+5,i,y+rand(7,20),leaf,rand(1,2))
    }
  }
  function lamp(x,y){
    const shine=ctx.createRadialGradient(x,y,2,x,y,19)
    shine.addColorStop(0,'#ffb226ab')
    shine.addColorStop(1,'#ffb22600')
    box(x-20,y-20,40,40,shine)
    box(x-4,y-6,9,13,ink)
    box(x-3,y-4,7,9,'#ff9620')
    box(x-2,y-3,5,7,'#fff273')
    box(x-1,y-2,3,5,'#fffed4')
  }
  for(const side of [0,1]){
    ctx.save()
    if(side){ctx.translate(w,0);ctx.scale(-1,1)}
    const edge=Math.round(w*(side?.26:.33))
    const floor=side?162:149
    if(forest){
      const b=Math.round(w*.094)
      box(0,0,b,190,ink)
      line(0,128,b+16,165,ink,b/2)
      line(b*.4,85,b+Math.min(49,w*.23),15,ink,12)
      for(let i=0;i<b-1;i+=4){
        for(let j=0;j<180;j+=23){
          box(i,j,4,23,rock)
          line(i,j,i+rand(-3,2),j+rand(13,23),rand(0,1)?light:ink,2)
        }
      }
      for(let x=b;x<w*.36;x+=rand(10,23)){
        const h=rand(42,zone?107:62)
        box(x,0,1,h,moss)
        for(let i=10;i<h;i+=5)oval(x+rand(-2,2),i,2,2,rand(0,1)?leaf:moss)
        if(zone&&rand(0,1))lamp(x,h)
      }
      for(let i=0;i<w*.4;i+=18)foliage(i,rand(2,36)-i*.1,20)
      foliage(4,59,Math.round(b*.6)+7)
      foliage(b,146,Math.round(b*.7)+5)
      if(!zone){
        for(let j=0;j<2;j++)box(b,floor-21+j*8,edge-b,4,'#954426')
        for(let j=b;j<edge-4;j+=14){
          box(j,floor-25,6,25,'#843d2d')
          box(j+1,floor-25,4,23,'#df893d')
          box(j+1,floor-25,3,3,'#ffd687')
        }
      }else if(zone===2){
        // Mossy ruins and a receding stone arch
        const u=Math.floor(edge*.56)
        oval(u,floor-27,22,23,ink)
        box(u-22,floor-27,45,27,ink)
        for(let j=0;j<10;j++){
          const a=j/9*Math.PI
          const x=u+23*Math.cos(a),y=floor-27-24*Math.sin(a)
          box(x-5,y-5,10,10,light)
          box(x-5,y-5,10,3,moss)
        }
        for(let j=0;j<3;j++)for(const d of [-1,1])box(u+d*23-5,floor-j*9-9,10,8,light)
        lamp(u+14,floor-19)
      }
    }else if(!water){
      for(let i=0;i<w*.48;i+=6){
        const h=rand(21,50)+(1-i/(w*.48))**3*66
        box(i,0,7,h,ink)
        line(i,h,i,h+rand(2,17),rock,4)
        if(frost)line(i,h+3,i,h+rand(5,23),moss,2)
      }
      if(zone===6){
        box(0,58,edge+14,7,ink)
        box(edge-21,0,7,164,ink)
        line(edge-21,89,edge+7,61,ink,4)
        chain(edge+8,64,30,ink)
        lamp(edge+8,97)
        box(0,floor-13,edge+19,6,ink)
        box(0,floor-14,edge+19,2,'#c58858')
        box(edge-51,floor-34,29,17,ink)
        for(const i of [edge-46,edge-28])oval(i,floor-17,4,4,light)
        box(edge-50,floor-33,27,4,light)
        for(let j=0;j<2;j++)box(5+j*9,90,5,210,j?leaf:moss)
      }
    }
    cliff(-12,floor,edge+12)
    if(!zone||zone===1||zone===3){
      const r=Math.min(38,Math.round(w*.108))
      if(!side||zone===3)mushroom(edge-r-2,floor-4,r,zone===0)
      if(side&&zone!==3){
        mushroom(edge*.51,floor-4,Math.floor(r*.65))
        mushroom(edge*.8,floor-3,Math.floor(r*.35))
      }
      mushroom(edge-2,floor-3,w<200?3:6)
      if(zone===3){
        for(let i=0;i<6;i++)mushroom(rand(0,edge),rand(177,249),rand(6,15))
        chain(edge-1,0,76,ink)
        lamp(edge-1,78)
      }
    }
    if(frost||zone===4){
      for(let i=0;i<14;i++)crystal(rand(0,edge-5),floor-3,rand(16,69),rand(-20,12),moss,leaf)
      for(let i=0;i<7;i++)crystal(rand(0,edge),228,rand(24,52),rand(-12,12),moss,leaf)
    }
    if(water){
      for(let i=0;i<16;i++){
        const x=rand(0,edge),h=rand(18,85)
        const c=['#fc6176','#ffb348','#148884','#6c55bc'][rand(0,3)]
        for(let j=0;j<h;j++){
          const u=x+Math.sin(j*.16)*4
          box(u,floor-j,4,2,c)
          if(j%9===0)line(u,floor-j,u+rand(-10,10),floor-j-8,c,3)
        }
      }
      for(let i=0;i<6;i++){
        const x=rand(edge,Math.floor(w*.47)),y=rand(48,87)
        oval(x,y,5,3,'#ff9754')
        box(x-7,y-2,3,5,'#ffd352')
        box(x+2,y-1,1,1,ink)
      }
    }
    if(forest)for(let i=0;i<w*.35;i+=23)foliage(i,186+i*.29,22)
    if(zone===6)for(let i=0;i<edge;i+=8)box(i,205,5,95,rand(0,1)?moss:leaf)
    ctx.restore()
  }
  return canvas
}

export function mountWorld(canvas){
  const ctx=canvas.getContext('2d',{alpha:false})
  const calm=matchMedia('(prefers-reduced-motion: reduce)')
  const rand=rng(39)
  const specks=Array.from({length:96},()=>[rand(0,999)/1000,rand(0,290),rand(3,14)])
  const cache=new Map()
  let w=0
  function layers(i){
    if(!cache.has(i)){
      if(cache.size>=3)cache.delete(cache.keys().next().value)
      cache.set(i,[landscape(i,w,false),landscape(i,w,true)])
    }
    return cache.get(i)
  }
  function scene(i,progress,time){
    const [back,front]=layers(i)
    const rise=Math.round(progress*38)
    ctx.drawImage(back,0,-Math.round(rise*.38))
    ctx.drawImage(front,0,-rise)
    ctx.fillStyle=zones[i][9]
    for(const [u,v,s] of specks){
      const x=Math.round(u*w+Math.sin(s+time*.8+v)*5)
      const y=Math.floor(((v+(i===5?time:-time)*s-rise*1.4)%290+290)%290)
      const size=s>10?2:1
      ctx.fillStyle=i===0?(s>8?'#ffac25':'#fffbc1'):zones[i][9]
      ctx.fillRect(x,y,size,size)
      if(i===7&&s>10){
        ctx.fillRect(x+1,y+3,2,1)
        ctx.fillRect(x+3,y+1,1,2)
      }else if(Math.sin(time*2+v)>.96){
        ctx.fillRect(x-1,y,3,1)
        ctx.fillRect(x,y-1,1,3)
      }
    }
  }
  return depth=>{
    const width=Math.max(128,Math.min(720,Math.round(256*canvas.clientWidth/(canvas.clientHeight||1))))
    if(width!==w){
      canvas.width=w=width
      canvas.height=256
      canvas.style.imageRendering='pixelated'
      cache.clear()
    }
    const d=Math.max(0,Math.min(10,depth/100))
    const i=Math.min(7,Math.floor(d)), t=i===7?(d-7)/3:d-i
    const time=calm.matches?0:performance.now()/1000
    scene(i,t,time)
    if(i<7&&t>.72){
      // A descending veil of the next environment, with a feathered edge.
      const p=(t-.72)/.28
      const top=Math.round((1-p)*354)-98
      ctx.save()
      ctx.beginPath()
      ctx.rect(0,top+98,w,256)
      ctx.clip()
      scene(i+1,0,time)
      ctx.restore()
      const [back,front]=layers(i+1)
      for(let y=Math.max(0,top);y<Math.min(256,top+98);y+=2){
        const a=(y-top)/98
        ctx.globalAlpha=a*a*(3-2*a)
        for(const layer of [back,front])ctx.drawImage(layer,0,y,w,2,0,y,w,2)
      }
      ctx.globalAlpha=1
    }
  }
}
