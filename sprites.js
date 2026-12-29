// Original pixel sprites. Each cell is one source pixel.
const palette={x:'#352237',b:'#753941',d:'#a34133',o:'#ef612c',a:'#ff9b37',y:'#ffdc61',w:'#fff7cd',h:'#8e4826',l:'#c37031',f:'#ffbd83',s:'#ffe2b4',p:'#fa8872',n:'#303462',u:'#3656a4',c:'#429bde',t:'#86f2ff'}
function sprite(canvas,rows){
  canvas.width=Math.max(...rows.map(r=>r.length))
  canvas.height=rows.length
  const ctx=canvas.getContext('2d')
  rows.forEach((r,y)=>[...r].forEach((k,x)=>{
    if(palette[k]){ctx.fillStyle=palette[k];ctx.fillRect(x,y,1,1)}
  }))
}
export function paintMage(canvas){
sprite(canvas,[
'               xxxxx',
'             xxaaaooxx',
'            xawyaooooodx',
'           xayooodxxdoox',
'          xayaooodx xddx',
'          xaaooooodx xx',
'         xyaaooooodx xyx',
'        xayaooooooddxywyx',
'       xaoooooddddddxxyx',
'       xbbnnnxxyyxnnbxx',
'    xxxnnnnnxywwayxnnnxxx',
'  xxaaaaaooooxyyxooooddddxx',
' xayyyyyyaaaaaaaoooooooooddx',
'xyaaaaoooooooooooddddddddbbx',
' xdddbbhlllllllhhhhhhbbxxxx       x',
'  xxxbhllhlhlhhhlhlhhhx         xxyxx',
'    xhlhhffhhfffhhffhhx        xyywyyx',
'    xhhfsxxssssssxxsfhx         xwywx',
'    xhfsstxsssssstxssfx        xyxyxyx',
'    xhfsnxxssssssxxssfx         xxyxx',
'     xfsppsssxsssssppx           xhx',
'   xxxhxfssssssssssfx          xxxhx',
' xxccuuxxcttttttcccx         xxssxhx',
'xctuunxcuxccccccuucuxxxxxxxxxccffxhx',
' xxxxxucuxxuuuuunxucuucttccuunxx xhx',
'    xucnxssxyyxwwxnuuuunnxxxx    xhx',
'   xuunxxffxyyxxxxnuxxx          xhx',
'  xnnnxuxxxunxwxnuuux            xbx',
'   xxxuucuuunxwxnuccux           xxx',
'    xccuuuunxxwxxnuccx',
'     xxnnnxx  xxnnnxx',
'    xhlhhx      xhhhlx',
'    xbbbx        xbbbx',
'     xxx          xxx'])
}
const letters={
M:'10001/11011/11111/10101/10001/10001/10001',
a:'00000/00000/01110/00001/01111/10001/01111',
p:'00000/00000/11110/10001/10001/10001/11110/10000/10000',
l:'11/01/01/01/01/01/01',
e:'00000/00000/01110/10001/11111/10000/01111',
D:'11110/10001/10001/10001/10001/10001/11110',
i:'1/0/1/1/1/1/1',
v:'00000/00000/10001/10001/10001/01010/00100'}
export function paintLogo(canvas){
  const leaf=['......x','.....xax','...xxxyxxx','...xayyaa x'.replace(' ',''),'x..xaayao x..x'.replace(' ',''),'xaxxaayaooxxax','xoaaayaaoooox','.xooaaoooodx','..xoooooodx','.xddoooddddx','.xxxxoxxxxxx','....xox','....xx']
  canvas.width=64;canvas.height=14
  const ctx=canvas.getContext('2d')
  leaf.forEach((r,y)=>[...r].forEach((k,x)=>{if(palette[k]){ctx.fillStyle=palette[k];ctx.fillRect(x,y,1,1)}}))
  for(const outline of [true,false]){
    let x=15
    for(const [i,c] of [...'MapleDive'].entries()){
      const rows=letters[c].split('/')
      rows.forEach((r,y)=>[...r].forEach((k,j)=>{
        if(k==='0')return
        ctx.fillStyle=outline?'#3c2330':i<5?(y<5?'#fff9da':'#ffda84'):(y<4?'#ffba39':'#ff7a25')
        if(outline)ctx.fillRect(x+j-1,y+1,3,4)
        else ctx.fillRect(x+j,y+2,1,1)
      }))
      x+=rows[0].length+1+(i===4?1:0)
    }
  }
}

// Rear-facing climbing cycle. Hands and opposite boots reach for alternate
// rungs, while the hat, scarf and pack follow the shift in weight.
export function climbFrames(){
  const idle=document.createElement('canvas')
  paintMage(idle)
  return Array.from({length:8},(_,i)=>{
    const c=document.createElement('canvas')
    c.width=38;c.height=36
    const ctx=c.getContext('2d')
    const sway=[0,1,1,1,0,-1,-1,-1][i]
    const rise=[1,0,0,1,1,0,0,1][i]
    function layer(rows,x,y,mirror=false){
      rows.forEach((row,j)=>[...row].forEach((ch,k)=>{
        if(!palette[ch])return
        ctx.fillStyle=palette[ch]
        ctx.fillRect(x+(mirror?row.length-1-k:k),y+j,1,1)
      }))
    }
    for(const side of [-1,1]){
      const step=side*[0,2,3,2,0,-2,-3,-2][i]
      layer([' xxxx ','xffssx','xssffx','xttttx','xccuux','xuuunx','xnuunx',' xnuxx','  xxx '],16+side*9,17+step,side===1)
      layer([' xnnnx ','xuuuunx','xnuunnx',' xnnnx ',' xhhhlx',' xbbbhx',' xxxxx '],15+side*5,26-step,side===1)
    }
    ctx.save()
    ctx.translate(sway,rise)
    layer(['  xxxxxxxxxxxxxxx  ',' xctcccuuuuuuccctx ','xcuuuuuuuuuuuuuuucx',' xnunnnnnnnnnnnunx ','  xcuuuuuuuuuucux  ','  xuuuuunnnuuuuux  ',' xcuuuuuunnuuuuucx ',' xcuuuunnnnnuuuucx ','xuuuuunnnnnnnuuuuux',' xxxxxxxxxxxxxxxxx '],9,21)
    layer([' xxxxxxxxxxx ','xllaaaaaaallx','xlhlllllllhll','xbhhhyyyhhhbx','xlhhhxyxhhhlx','xlhhhhhhhhhlx',' xbbbbbbbbbx ','  xxxxxxxxx  '],12,22)
    layer(['  xxxxxxxxxxxxxxx  ',' xhlhlhlhlhlhlhlhx ',' xhlllhllhlhhllhhx ',' xhhllhhllhlhlhhbx ','  xhhhhlhhhhhhhhx  ','  xbhhhbhhhhbhhbx  ','   xbbbbbbbbbbbx   ','  xcttttttttttccx  ','   xcccccccuuuux   ','    xxxxxxxxxxx    '],9,12)
    layer(['     xxxx','   xxtccx','  xtcuux ',' xcuunx  ','xuunxx   ',' xxx     '],4,17+(i%3))
    ctx.translate(33,0);ctx.scale(-1,1)
    ctx.drawImage(idle,0,0,28,15,0,0,28,15)
    ctx.restore()
    return c
  })
}
