import assert from 'node:assert/strict'
import engine from './engine.js'
import {run} from './ai.mjs'
let calls=0
const r=await run('name,joined,status\nA,7 March 2024,active\nB,2025-02-29,paused\nC,2024/02/29;pending\nD,2024-03-01,actve',
 {parseRows:engine.parseRows,generate:async()=>({text:++calls===2?'2024-03-07':'wrong'})})
assert.equal(calls,4)
assert.equal(r.review.length,2)
assert.equal(r.csv,'name,joined,status\n"A",2024-03-07,active\n"C",2024-02-29,pending')
assert.match(r.review[1],/verify 2024-03-01 and active manually/)
