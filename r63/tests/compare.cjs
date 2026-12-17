const assert = require('node:assert/strict')
function randomFor(seed) {
  let x = seed >>> 0
  return () => {
    x = (Math.imul(x,1664525)+1013904223) >>> 0
    return x / 4294967296
  }
}
function paired(play, count=100) {
  const matches=[]
  for(let seed=1;seed<=count;seed++) {
    for(const reversed of [false,true]) {
      const result=play(seed,reversed)
      assert.ok(['first','second','draw','timeout'].includes(result.winner))
      matches.push({seed,reversed,...result})
    }
  }
  const tally={}
  for(const m of matches) tally[m.winner]=(tally[m.winner]||0)+1
  return {count:matches.length,tally,matches}
}
const fs=require('fs')
const src=fs.readFileSync(process.argv[2]||'index.html','utf8')
const code=require('./gear-source.cjs')(src)+src.slice(src.indexOf('const AK38Turn=')).split('\n})();')[0]+'\n})();'
const planner=code.replace('if(turn>1)next(b);','next(b);').replace('return Object.freeze({create,','return Object.freeze({choose,create,')
const cards=JSON.parse(fs.readFileSync(require('path').join(__dirname,'cards.json')))
const engine=Function(planner+';return AK38Turn')()
function shuffled(seed) {
  const rand=randomFor(seed), pool=cards.slice()
  for(let i=pool.length-1;i>0;i--) {
    const j=Math.floor(rand()*(i+1))
    ;[pool[i],pool[j]]=[pool[j],pool[i]]
  }
  return pool
}
for(const equal of [false,true]){
 const run=Function((equal?planner.replace('next(b);promote(b);','if(turn>1)next(b);promote(b);'):planner)+';return AK38Turn')()
 const summary=paired((seed,reversed)=>{
   const pool=shuffled(seed), pair=[pool.slice(0,8),pool.slice(8,16)]
   if(reversed)pair.reverse()
   const g=run.create(...pair)
   let s
   for(let t=1;t<=24;t++){
     s=g.snapshot()
     for(const {i,k} of engine.choose(s.a,s.b.board,t)) assert(g.play(i,k,t))
     assert(g.end(t))
     if(!g.snapshot().finished)assert(g.reply(t))
     s=g.snapshot()
     if(s.finished)break
     assert(g.begin(t))
   }
   return {winner:({ally:'first',enemy:'second',draw:'draw'})[s.finished]||'timeout',turn:s.turn}
 },250)
 console.log(equal?'4/4':'4/6',summary.count,summary.tally)
 fs.writeFileSync('matches-'+(equal?'44':'46')+'.json',JSON.stringify(summary))
}
// Verify only public input is required, and idle rear melee is deferred.
const melee={role:'melee',hp:100,cost:2,atk:20},range={...melee,role:'range'}
const blank=[null,null,null]
const plan=(hand,board=blank,energy=4,round=1)=>engine.choose({hand,board,energy,
 get draw(){throw Error('hidden draw accessed')}},blank,round)
assert.deepEqual(plan([range,melee]),[{i:1,k:0},{i:0,k:1}])
assert.deepEqual(plan([melee],[melee,null,null]),[])
assert.deepEqual(plan([melee],[melee,null,null],4,24),[{i:0,k:1}])
assert.deepEqual(plan([range,range]),[{i:0,k:0},{i:0,k:1}])
assert.deepEqual(plan([range,{...melee,cost:5}]),[])
assert.deepEqual(plan([range],[melee,range,range]),[])
assert.deepEqual(plan([range],[melee,null,null],1),[])
const actual=Function(code+';return AK38Turn')()
const boardFor=hand=>{
 const g=actual.create([range],hand)
 assert(g.end(1)&&g.reply(1))
 return g.snapshot().b
}
assert.equal(boardFor([{...melee,cost:5}]).energy,4)
assert.deepEqual(boardFor([range,melee]).board.map(x=>x?.role),['melee','range',undefined])
console.log('9 regression checks passed')
