// Run against the Pages staging folder only. Reuse unchanged artwork across builds.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const build=Number(process.env.GITHUB_RUN_NUMBER)
if(!Number.isSafeInteger(build)||build<1)throw Error('Missing Pages run number')
const files=readdirSync('public')
const assets=new Map(files.map(name=>[name,/\.(js|css)$/.test(name)?'build'+build:
  createHash('sha256').update(readFileSync('public/'+name)).digest('hex').slice(0,12)]))
for(const name of files.filter(n=>/\.(html|js|css)$/.test(n))){
  const path='public/'+name
  const content=readFileSync(path,'utf8').replace(/\.\/([\w.-]+\.(?:js|css|webp|png|woff))\b(?:\?v=\d+)?/g,(_,asset)=>{
    if(!assets.has(asset))throw Error('Missing public asset '+asset)
    return './'+asset+'?v='+assets.get(asset)
  })
  writeFileSync(path,content)
}
writeFileSync('public/version.json',JSON.stringify({build}))
const release=readFileSync('CHANGELOG.md','utf8').match(/^## (\d+\.\d+\.\d+) /m)?.[1]
if(!release)throw Error('Missing release in CHANGELOG.md')
const index='public/index.html'
writeFileSync(index,readFileSync(index,'utf8').replace(/(<small id="release">)v[\d.]+/,(_,tag)=>tag+'v'+release))
