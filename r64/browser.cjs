const assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
(async()=>{
const input=path.resolve(process.argv[2]), mode=process.argv[3]||'baseline', out=process.argv[4]||'/tmp/r64-qa', width=+(process.argv[5]||320);
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
const p=await browser.newPage({viewport:{width,height:width===320?568:844},hasTouch:true,isMobile:true, reducedMotion:'reduce'});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.clock.install();
await p.route('**/*',r=>r.request().url()==='http://ak.local/'?r.fulfill({path:input,contentType:'text/html'}):r.abort());
await p.goto('http://ak.local/',{timeout:90000});
await p.locator('#akHome [data-action=battle]').tap();
const state=()=>p.evaluate(()=>AK56TurnState());
const shot=(name)=>p.screenshot({path:path.join(out,width+'-'+name+'.png'),timeout:10000});
const turns=[];
for(let i=1;i<=25;i++){
 let cur=await state();
 assert(cur.turnReady && cur.turn===i,JSON.stringify(cur));
 assert(cur.hand.length>0);
 if(i>=23)await shot('turn'+i);
 if(i===25){
  assert.equal(mode,'candidate'); assert(!(await p.locator('#akcover').isVisible()));
  const c=cur.hand.find(card=>card.cost<=cur.sides.ally.energy);assert(c);
  await p.locator('.akcard[data-id="'+c.id+'"]').tap();
  const lane=await p.locator('.aklane[data-lane="'+cur.nextLane+'"]').boundingBox();assert(lane);
  await p.touchscreen.tap(lane.x+lane.width/2,lane.y+lane.height*.74);
  const placed=await state();assert.equal(placed.hand.length,cur.hand.length-1);
  assert.equal(placed.units.filter(u=>u.team==='ally').length,1);
  await shot('turn25-card-placed');break;
 }
 await p.locator('#ak56end').tap();
 for(let tries=0;tries<10;tries++){
  await p.clock.fastForward(700);
  cur=await state();
  if(!cur.playing||(cur.turnReady&&cur.turn>i))break;
 }
 turns.push({ended:i,next:cur.turn,phase:cur.phase,playing:cur.playing,hand:cur.hand.length,allyHP:cur.allyHP,enemyHP:cur.enemyHP,result:cur.result});
 if(!cur.playing){
  await shot('result'); assert.equal(i,24); assert.equal(mode,'baseline'); assert(cur.hand.length>0);
  assert(await p.locator('#akcover').isVisible()); break;
 }
 assert.equal(cur.turn,i+1);
}
assert.deepEqual(errors,[]);
console.log(JSON.stringify({mode,width,turns,final:await state()},null,2));
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
