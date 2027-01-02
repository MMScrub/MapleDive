// Draw the results chart in logical pixels, independently of the scrolling world.
const themes=[
  [0,'#ffdc74','#20365e'],[645,'#ffc27e','#312346'],[1450,'#bfefff','#122e59'],
  [2130,'#5affe6','#031d40'],[3280,'#d6a0ff','#1c1037'],[3634,'#84fff4','#081642']
]
export function distribution(rows,depth){
  if(!Array.isArray(rows)||rows.length>201)return null
  const bins=Array(14).fill(0),seen=new Set()
  let total=0,lower=0
  for(const row of rows){
    const {score,n}=row||{}
    if(!Number.isInteger(score)||score<0||score>7000||score%35||seen.has(score)||
      !Number.isSafeInteger(n)||n<=0)return null
    seen.add(score)
    bins[Math.min(13,Math.floor(score/500))]+=n
    total+=n
    if(score<depth)lower+=n
  }
  if(total<20||!Number.isSafeInteger(total))return null
  return {bins,total,percent:Math.floor(lower*100/total)}
}
export function chartModel({zone,title,place,gains,rows}){
  const depth=gains.reduce((a,b)=>a+b,0)
  const stats=distribution(rows,depth)
  const [crop,accent,shade]=themes[depth===7000?5:zone]
  const width=412,base=173
  const score=depth.toLocaleString('en-US')+' m'
  const banner={crop,accent,shade,score,place,title}
  if(!stats)return banner
  // Rank uses the exact scores. Only the curve is smoothed.
  const peak=Math.max(...stats.bins)
  function y(x){
    const f=x*14-.5,i=Math.floor(f),u=f-i,n=k=>stats.bins[k]||0
    return base-70*(n(i-1)*(1-u)**3+n(i)*(3*u**3-6*u*u+4)+
      n(i+1)*(-3*u**3+3*u*u+3*u+1)+n(i+2)*u**3)/(6*peak)
  }
  const caption='Deeper than '+stats.percent+'% of today’s dives'
  return {...banner,stats,caption,base,width,end:depth/7000,y}
}

function text(c,str,x,y,size,color='#fffbed',align='left',weight=900){
  c.font=weight+' '+size+'px Nunito, sans-serif'
  c.textAlign=align
  c.fillStyle=color
  c.fillText(str,x,y)
}
function dot(c,x,y,r,color){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()
}
export function paintChart(c,m,map){
  const {crop,accent,shade,title,place,score,stats,caption,width,base,y}=m
  c.save()
  c.imageSmoothingEnabled=false
  const h=stats?232:90
  c.drawImage(map,0,crop+(stats?0:200),1448,stats?700:272,0,0,480,h)
  const dark=c.createLinearGradient(0,0,0,h)
  dark.addColorStop(0,shade+'c4');dark.addColorStop(.5,shade+'99');dark.addColorStop(1,shade+'fa')
  c.fillStyle=dark;c.fillRect(0,0,480,h)
  c.shadowColor='#0b102b';c.shadowBlur=5
  text(c,title.toUpperCase(),20,25,14)
  text(c,score,18,67,43)
  c.shadowBlur=0
  c.font='900 15px Nunito, sans-serif'
  const pill=Math.ceil(c.measureText(place).width)+28
  c.beginPath();c.roundRect(461-pill,17,pill,30,15)
  c.fillStyle='#16122ad9';c.fill();c.lineWidth=1;c.strokeStyle=accent;c.stroke()
  text(c,place,461-pill/2,37,15,accent,'center')
  if(!stats){c.restore();return}
  const L=34
  c.beginPath()
  for(let k=0;k<=width;k++)c.lineTo(L+k,y(k/width))
  c.strokeStyle=accent;c.lineWidth=2.6;c.shadowBlur=9;c.shadowColor=accent;c.stroke();c.shadowBlur=0
  c.lineTo(L+width,base);c.lineTo(L,base);c.closePath()
  const fill=c.createLinearGradient(0,103,0,base)
  fill.addColorStop(0,accent+'ac');fill.addColorStop(1,accent+'18')
  c.fillStyle=fill;c.fill()
  c.fillStyle='#ffffff60';c.fillRect(L,base,width,1)
  for(let i=0;i<=7;i++)text(c,i?i+'k':'0',L+width*i/7,192,14,'#eaf5ff','center',800)
  c.fillStyle='#ffffff38';c.fillRect(20,200,440,1)
  text(c,caption,240,222,17,'#fffbed','center')
  const x=L+width*m.end,top=y(m.end),gold='#ffdf77'
  c.fillStyle=gold;c.fillRect(x-1,top,2,Math.max(0,base-top))
  dot(c,x,top,7,'#201530');dot(c,x,top,5,gold)
  c.shadowColor='#100c27';c.shadowBlur=4
  text(c,'YOU',x,top-14,14,gold,'center')
  c.restore()
}
export function mountChart(canvas){
  const map=new Image()
  map.src='./map.webp'
  const c=canvas.getContext('2d')
  let model
  return {
    start(data){
      model=chartModel(data)
      canvas.height=model.stats?464:180
      delete canvas.dataset.painted
      if(model.stats)canvas.setAttribute('aria-label',model.caption+' · '+model.stats.total+' Daily dives')
      else canvas.removeAttribute('aria-label')
    },
    tick(){
      if(!model||!map.naturalWidth||document.fonts?.status==='loading')return
      c.setTransform(2,0,0,2,0,0)
      paintChart(c,model,map)
      canvas.dataset.painted='true'
      model=null
    }
  }
}
