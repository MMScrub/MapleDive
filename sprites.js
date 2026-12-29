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
