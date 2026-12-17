const assert=require('node:assert/strict');
const html=require('fs').readFileSync(process.argv[2],'utf8');
const code=html.slice(html.indexOf('const AKGear='),html.indexOf('const AKFX=(()=>'))+
 html.slice(html.indexOf('const AK38Turn='),html.indexOf('const AK56Adapter='));
const [g,engine]=new Function(code+';return [AKGear,AK38Turn]')();
const unit=(role='melee',hp=60,atk=3,color=0)=>({name:role,role,hp,atk,color,cost:0});
const kit=id=>[id,...g.items.map(x=>x.id).filter(x=>x!==id).slice(0,7)];
for(const item of g.items){
 const e=engine.create([unit('melee',60,3,item.color%5)],[unit('melee',60,3,1)],kit(item.id));
 assert(!e.equip(0,item.id,1));
 assert(e.play(0,0,1));
 assert(!e.equip(0,item.id,0));
 assert(e.equip(0,item.id,1));
 assert(!e.equip(0,item.id,1));
 const initial=e.snapshot();
 assert.equal(initial.a.energy,4-item.cost);
 assert.equal(initial.a.board[0].atk,3+item.atk);
 assert.equal(initial.last.length,0);
 assert(e.end(1));assert(!e.equip(0,item.id,1));
 assert(e.reply(1));assert(e.begin(1));
 assert(e.end(2));
 const hits=e.snapshot().last;
 assert.equal(hits.length,item.extra&&item.extra!=='range'?2:1);
 if(hits.length===2)assert.equal(hits[1].role,item.extra);
}
const e=engine.create([unit('range'),unit('melee')],[unit('melee',30,60,1)],kit(9));
assert(e.play(0,0,1));assert(e.play(0,1,1));assert(e.equip(1,9,1));
assert(e.end(1));assert(e.reply(1));assert(e.begin(1));
assert.equal(e.snapshot().a.board[0].gear,9);
assert(e.end(2));assert.deepEqual(e.snapshot().last.map(x=>x.role),['melee','magic']);
const duel=engine.create([unit('magic',70,20)],[unit('melee',10,3),unit('magic',40)],kit(9));
duel.play(0,0,1);duel.equip(0,9,1);duel.end(1);duel.reply(1);
assert(duel.snapshot().b.board.some(x=>x?.gear!=null));
duel.begin(1);duel.end(2);
const [first,second]=duel.snapshot().last;
assert(first.dead);assert.notEqual(first.targetInstance,second.targetInstance);
console.log('59 items, stale turns, shifting, bot and lethal retargeting passed');
{
 const e=engine.create([{...unit(),cost:9},unit()],[unit()],kit(0));
 assert(!e.sacrifice('unit','enemy:0',1));
 assert(!e.sacrifice('gear',0,0));
 assert(e.sacrifice('unit','ally:0',1));
 assert.equal(e.snapshot().a.energy,10);
 assert.equal(e.snapshot().a.hand.length,1);
 assert(!e.sacrifice('gear',0,1));
 assert(e.end(1)&&e.reply(1)&&e.begin(1));
 const f=engine.create([unit()],[unit()],kit(0));
 assert(f.sacrifice('gear',0,1));
 assert(!f.sacrifice('gear',1,1));
 assert(!f.snapshot().a.kit.includes(0));
 assert(f.snapshot().b.kit.includes(0));
 assert(f.end(1)&&!f.sacrifice('gear',1,1)&&f.reply(1)&&f.begin(1));
 assert(f.sacrifice('gear',1,2));
}
for(const cost of [4,5,6,9]){
 const game=engine.create([unit()],[{...unit(),cost}],kit(0));
 assert(game.end(1)&&game.reply(1));
 const {a,b}=game.snapshot();
 assert.equal(b.spentTurn===1,cost===5||cost===6);
 assert.equal(!!b.board[0],cost<=6);
 assert.equal(b.energy,cost===9?4:0);
 assert.equal(a.kit.length,8);
 assert.equal(b.kit.length,cost===5||cost===6?7:8);
 if(cost===5)assert(!b.kit.includes(0));
}
