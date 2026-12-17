const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(process.argv[2]||'index.html','utf8');
const start=html.indexOf('const AK38Turn='),end=html.indexOf('})();',html.indexOf('const AK56Adapter=',start))+5;
let now=0,key=0,queue=[],deck,roles,doc={dispatchEvent(){frame()}},frame=()=>{};
const gear=require("./gear-source.cjs")(html);
const [engine,ui]=new Function('window','AKIcons','document','setTimeout','clearTimeout',gear+html.slice(start,end)+';return [AK38Turn,AK56Adapter]')(
 {ArenaKart328:{menu:()=>({collection:deck,deck:deck.map(c=>c.t)}),details:id=>deck[id]}},{role:id=>roles[id]},doc,(fn,ms)=>{queue.push({fn,time:now+ms,key:++key});return key},id=>{queue=queue.filter(c=>c.key!==id)});
const catalog=gear?Function(gear+';return AKGear')():null;
const tick=()=>{const job=queue.shift();now=job.time;job.fn()};
const targets={melee:[[0],[],[]],range:[[],[2,1,0],[1,2,0]],magic:[[0,1,2],[1,0,2],[2,0,1]],chaos:[[],[],[]]};
let n=0;
for(const [role,positions] of Object.entries(targets))for(let pos=0;pos<3;pos++)for(let mask=0;mask<8;mask++){
 const occupied=i=>mask&(1<<i);
 assert.equal(engine.priority(role,pos).find(occupied),positions[pos].find(occupied));n++;
}
for(let p=0;p<3;p++){const b=[1,2,3];engine.removeSlot(b,p);assert.deepEqual(b,[1,2,3].filter(x=>x!==p+1).concat(null))}
const unit=(atk,hp)=>({name:'test',role:'magic',cost:0,atk,hp});
const g=engine.create([unit(200,10),unit(200,10),unit(200,10)],[unit(1,1),unit(1,1),unit(1,1)]);
for(let i=1;i<=3;i++){assert(g.end(i));assert(!g.end(i));assert(g.reply(i));assert(!g.reply(i));assert(g.begin(i));assert(!g.begin(i));}
for(let j=0;j<3;j++)assert(g.play(0,j,4));assert(g.end(4));const chain=g.snapshot();assert.equal(chain.finished,'ally');assert.equal(chain.last.length,3);assert.deepEqual(chain.last.map(x=>x.to),[0,1,0]);assert.equal(new Set(chain.last.map(x=>x.targetInstance)).size,3);assert(!g.reply(4));
const counts={matches:0,turns:0,strikes:0,deaths:0,completed:0,stillPlayable:0};
for(let sample=0;sample<100;sample++){
 deck=Array.from({length:8},(_,t)=>({t,name:String(t),hp:5+((t+sample)*7%41),atk:1+((t+sample*2)*3%23),cost:1+(sample+t)%4}));
 roles=deck.map(c=>['melee','ranged','magic','magic'][(sample*7+c.t)%4]);
 assert(ui.start());
 let old,flight=null,attacks=new Map(),dead=new Set();
 frame=()=>{
   const s=ui.state(),ev=ui.fx();
   assert(ev.length<=1,'multiple simultaneous effects');
   if(ev.length){
     const {source,target,kind,amount}=ev[0];
     assert(!dead.has(source.id));assert(!dead.has(target.id));
     if(kind==='damage'){
       assert(!flight);
       const victim=s.units.find(u=>u.id===target.id);assert(victim&&victim.hp>0);
       const from=s.units.find(u=>u.id===source.id);assert(from&&from.hp>0);
       const swing=attacks.get(source.id)||0;
       const item=from.gear==null?null:catalog.items[from.gear];
       const role=ev[0].family;
       const main=/magic|mage|heal|support/.test(roles[from.type])?'magic':roles[from.type]==='ranged'?'range':'melee';
       const active=r=>r==='magic'||(r==='melee'?from.lane===1:from.lane!==1);
       const expected=[{role:main,power:from.atk},...(item?.extra?[{role:item.extra,power:item.power}]:[])].filter(x=>active(x.role));
       assert(swing<expected.length);
       assert.equal(role||main,expected[swing].role);
       const power=expected[swing].power;
       const absorbed=role==='magic'?0:Math.min(power,victim.armor||0);
       assert.equal(ev[0].absorbed||0,absorbed);
       assert.equal(power-absorbed,amount);
       attacks.set(source.id,swing+1);
       flight={id:victim.id,hp:Math.max(0,victim.hp-amount),time:now};counts.strikes++;
     }else{
       assert.equal(kind,'death');assert.equal(old.units.find(u=>u.id===target.id).hp,0);
       assert(!s.units.find(u=>u.id===target.id));dead.add(target.id);counts.deaths++;
     }
   }else if(flight){
     assert.equal(s.units.find(u=>u.id===flight.id).hp,flight.hp);
     assert.equal(now-flight.time,144);flight=null;
   }
   old=s;
 };
 for(let turn=1;turn<=60&&ui.state().playing;turn++){
   attacks.clear();
   for(let j=0;j<3;j++){
     const s=ui.state(),c=s.hand.find(x=>x.cost<=s.sides.ally.energy);
     if(!c||s.nextLane<0)break;
     assert(ui.play(c.id,s.nextLane,.3).ok);
   }
   assert(ui.end());assert(!ui.end());frame();
   while(queue.length)tick();
   assert(!flight);counts.turns++;
 }
 if(ui.state().playing){assert.equal(ui.state().result,'');assert(ui.state().turnReady);counts.stillPlayable++;ui.quit();}else{assert(['win','loss','draw'].includes(ui.state().result));counts.completed++;}counts.matches++;
}
assert(ui.start());assert(ui.end());ui.quit();assert(ui.start());while(queue.length)tick();assert(ui.state().turnReady);assert.equal(ui.state().turn,1);
console.log({priorityChecks:n,chainDeaths:chain.last.length,...counts});
// Empty board with reserves is legal. Refuse stale tokens and overdraw.
const reserves=Array.from({length:8},()=>({...unit(1,80),cost:1}));
const h=engine.create(reserves,reserves);
assert(!h.play(0,1,1));assert(!h.play(0,0,0));assert(h.play(0,0,1));assert(!h.play(0,0,1));
assert(h.end(1));assert(!h.play(0,1,1));assert(!h.reply(2));assert(h.reply(1));assert(h.begin(1));
assert(!h.end(1));assert.equal(h.snapshot().a.hand.length,4);assert.equal(h.snapshot().a.draw.length,3);assert.equal(h.snapshot().a.energy,5);
const expensive=Array.from({length:8},()=>({...unit(1,80),cost:11}));
const stale=engine.create(expensive,expensive);
for(let t=1;t<=26;t++){
 const side=stale.snapshot().a;
 assert.equal(side.energy,Math.min(10,4+2*(t-1)));assert.equal(side.hand.length,4);assert.equal(side.draw.length,4);
 assert(!stale.play(0,0,t));assert(stale.end(t));assert(stale.reply(t));
 assert(stale.begin(t));
}
assert.equal(stale.snapshot().finished,'');assert(!stale.end(26));assert.equal(stale.snapshot().turn,27);
console.log('Empty board, no forced timeout/draw, carry, turn tokens passed');
