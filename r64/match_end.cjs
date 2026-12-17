const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(process.argv[2],'utf8');
const start=html.indexOf('const AK38Turn='),end=html.indexOf('const AK56Adapter=',start);
const gear=require('./gear-source.cjs')(html);
const engine=Function(gear+html.slice(start,end).replace('Object.freeze({create,priority,allowedSlot,removeSlot})','Object.freeze({create,priority,allowedSlot,removeSlot,choose})')+';return AK38Turn')();
const card=(atk=1,hp=1)=>({name:'test',role:'magic',cost:1,atk,hp});
const reserve=Array.from({length:12},()=>card(100,25));
const bot=Array.from({length:12},()=>card(1,1));
const fight=engine.create(reserve,bot);
for(let t=1;t<=24;t++){
  assert(fight.end(t));
  assert(fight.reply(t));
  const s=fight.snapshot();
  assert.equal(s.a.board.some(Boolean),false);
  assert.equal(s.a.hand.length,4);
  assert.equal(s.a.draw.length,8);
  assert.equal(s.finished,'','no result while ally reserves remain on turn '+t);
  assert(fight.begin(t));
}
assert(fight.play(0,0,25));
assert(fight.end(25));
assert(fight.reply(25));
assert(fight.begin(25));
assert(fight.snapshot().a.board[0]);
for(let t=26;t<42&&!fight.snapshot().finished;t++){
  const s=fight.snapshot();
  for(let i=s.a.board.findIndex(x=>!x);i>=0&&i<3;i++)
    if(!fight.play(0,i,t)) break;
  assert(fight.end(t));
  if(!fight.snapshot().finished){assert(fight.reply(t));if(!fight.snapshot().finished) assert(fight.begin(t));}
}
assert.equal(fight.snapshot().finished,'ally','post-24 recovery with legitimate win');
assert.equal(fight.snapshot().b.board.some(Boolean),false);
assert.equal(fight.snapshot().b.hand.length+fight.snapshot().b.draw.length,0);

const loss=engine.create([card()],[card(100,25)]);
assert(loss.play(0,0,1));assert(loss.end(1));assert(loss.reply(1));
assert.equal(loss.snapshot().finished,'enemy','true exhaustion still loses');
assert.equal(loss.snapshot().phase,'result');
assert(!loss.begin(1));
const plannerInput={board:[card(),null,null],hand:[{...card(50,50),role:'melee'}],energy:10};
const options=[null,null,null];
const ordinary=engine.choose(plannerInput,options,23);
assert.deepEqual(ordinary,[]);
assert.deepEqual(engine.choose(plannerInput,options,24),ordinary,'no inactive rear placement from round 24');
assert.deepEqual(engine.choose(plannerInput,options,99),ordinary);
assert(!html.includes("text('#aktime','Tur '+s.turn+'/24')"));
console.log('24-turn premature loss gone; recovery, true exhaustion win/loss, planner and counter PASS');
