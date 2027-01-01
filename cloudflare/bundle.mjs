import {baselines,blendTiers} from './baselines.mjs'
// Produce a single ES module for the Cloudflare dashboard editor.
import {readFileSync} from 'node:fs'
import {questions,originalCount,previousCount} from '../data.js'
import {deck} from '../engine.js'
const catalog=questions.map(({id,answers,legacy})=>legacy?{id,answers,legacy:{id:legacy.id}}:{id,answers})
const code=readFileSync(new URL('./worker.mjs',import.meta.url),'utf8')
console.log('const originalCount='+originalCount+';')
console.log('const questions='+JSON.stringify(catalog,null,1)+';')
console.log('const previousCount='+previousCount+';')
console.log('const baselines='+JSON.stringify(baselines)+';')
console.log(deck.toString())
console.log(blendTiers.toString())
console.log(code.replace(/^import .*$/gm,''))
