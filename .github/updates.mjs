import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {watchUpdates} from '../updates.js?v=build10'
const {build}=JSON.parse(readFileSync('public/version.json'))
assert.equal(build,Number(process.env.GITHUB_RUN_NUMBER))
assert.ok(readFileSync('public/main.js','utf8').includes('./updates.js?v=build'+build))
assert.ok(readFileSync('public/updates.js','utf8').includes('./version.json?t='))
const tick=()=>new Promise(resolve=>setImmediate(resolve))
function simulate(idle,next,version='065'){
  const listeners={},navigation=[]
  const listen=(name,cb)=>listeners[name]=cb
  const env={
    document:{hidden:false,addEventListener:listen},addEventListener:listen,
    location:{href:'https://example.org/MapleDive/?v='+version,replace:url=>navigation.push(url)},
    navigator:{onLine:true},setInterval:cb=>listeners.poll=cb,
    fetch:async(path,opts)=>{
      assert.equal(opts.cache,'no-store')
      return {ok:true,json:async()=>({build:next})}
    }
  }
  const apply=watchUpdates(()=>idle,env)
  return {listeners,navigation,apply,env}
}
const idle=simulate(true,11)
const active=simulate(false,11)
const same=simulate(true,10)
const stale=simulate(true,11,'build11')
await tick()
assert.deepEqual(idle.navigation,['https://example.org/MapleDive/?v=build11'])
assert.equal(active.navigation.length+same.navigation.length+stale.navigation.length,0)
active.env.navigator.onLine=false
assert.equal(active.apply('practice'),false)
active.env.navigator.onLine=true
assert.ok(active.apply('practice'))
assert.deepEqual(active.navigation,['https://example.org/MapleDive/?v=build11&resume=practice'])
await idle.listeners.poll()
assert.equal(idle.navigation.length,1)
console.log('Build stamping, idle updates, deferred Practice, stale HTML and offline checks passed')
