const assert=require('node:assert/strict'),path=require('node:path');
const {chromium}=require('playwright');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.clock.install();
 await p.route('**/*',r=>r.request().url()==='http://ak.local/'?r.fulfill({path:path.resolve(process.argv[2]),contentType:'text/html'}):r.abort());
 await p.goto('http://ak.local/',{timeout:90000});
 await p.locator('#akHome [data-action=battle]').tap();
 const state=()=>p.evaluate(()=>AK56TurnState());
 const step=async(t)=>{
   await p.locator('#ak56end').tap();
   for(let j=0;j<15;j++){
      await p.clock.fastForward(700);
      const s=await state(); if(s.turnReady&&s.turn===t+1)return;
   }
   throw Error('Turn did not advance: '+t);
 };
 for(let i=1;i<=3;i++)await step(i);
 for(let j=0;j<4&&await p.locator('#ak328.kitMixed,#ak328.kitMode').count();j++)await p.locator('#kitOpen').tap();
 for(let j=0;j<3;j++){
   const s=await state();
   const c=s.hand.filter(x=>x.cost<=s.sides.ally.energy).sort((a,b)=>a.cost-b.cost)[0];assert(c);
   const card=p.locator('.akcard[data-id="'+c.id+'"]');assert(await card.isEnabled());
   await card.tap();
   const lane=await p.locator('.aklane[data-lane="'+s.nextLane+'"]').boundingBox();
   await p.touchscreen.tap(lane.x+lane.width*.5,lane.y+lane.height*.74);
   assert.equal((await state()).hand.length,s.hand.length-1);
 }
 const s=await state();assert.equal(s.nextLane,-1);assert.equal(s.hand.length,1);
 assert(s.sides.ally.energy>=s.hand[0].cost,'remaining card must be affordable');
 const rem=p.locator('.akcard[data-id="'+s.hand[0].id+'"]');
 assert(await rem.isDisabled());assert((await rem.getAttribute('title')).includes('Saha dolu'));
 await step(4);
 assert.deepEqual(errs,[]);
 console.log(JSON.stringify({full:true,disabled:true,after:await state()}));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
