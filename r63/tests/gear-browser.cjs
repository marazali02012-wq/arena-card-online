const assert=require('node:assert/strict');
(async()=>{
const browser=await require('playwright').chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'})
try{
const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true})
p.setDefaultTimeout(9000)
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log('ERR',e.message)})
await p.route('http://localhost:8345/',r=>r.fulfill({path:process.argv[2],contentType:'text/html'}))
p.setDefaultNavigationTimeout(60000);await p.goto('http://localhost:8345/')
await p.waitForTimeout(800)
const shot=async name=>p.screenshot({path:name+'.png'})
await shot('home')
await p.click('#akHome [data-armory]')
for(const [width,height] of [[390,844],[360,800],[320,568]]){
 await p.setViewportSize({width,height})
 await shot('editor'+width)
}
await p.click('[data-color="5"]')
assert.equal(await p.locator('.kitList button').count(),9)
await p.click('[data-color="-1"]')
await p.click('.kitBelt [data-gear="52"]')
assert.equal(await p.locator('.kitList button').count(),59)
await p.click('[data-do=toggle]')
await p.click('.kitList [data-gear="2"]')
await p.click('[data-do=toggle]')
await p.click('[data-do=save]')
await p.reload()
await p.click('#akHome [data-armory]')
assert.equal(await p.locator('.kitBelt [data-gear="2"]').count(),1)
await p.click('[data-do=reset]');await p.click('[data-do=save]')
await p.click('#akHome [data-action=battle]')
await p.waitForFunction(()=>AK56TurnState().turnReady)
const state=()=>p.evaluate(()=>AK56TurnState())

const mixed=async()=>{
 for(let i=0;i<4&&!await p.locator('#ak328.kitMixed').count();i++)await p.tap('#kitOpen')
 assert.equal(await p.locator('.kitTray button:visible').count(),2)
}
const allUnits=async()=>{
 for(let i=0;i<4&&await p.locator('#ak328.kitMixed,#ak328.kitMode').count();i++)await p.tap('#kitOpen')
 assert.equal(await p.locator('.akhand > :visible').count(),4)
}
await mixed()
assert.equal(await p.locator('.akcard:visible').count(),2)
await shot('mixed320')
await p.tap('.akcard[data-id="1"]')
const lane=await p.locator('.aklane[data-lane="1"]').boundingBox()
const x=lane.x+lane.width/2,y=lane.y+lane.height*.74
await p.touchscreen.tap(x,y)
await shot('place')

await p.tap('#kitOpen');await shot('tray')
await p.tap('.kitTray [data-gear="11"]')
await p.touchscreen.tap(x,y)
await shot('blocked')
assert.equal((await state()).kit.length,8)
const box=await p.locator('.kitTray [data-gear="52"]').boundingBox()
await p.mouse.move(box.x+15,box.y+15);await p.mouse.down()
await p.mouse.move(x,y,{steps:8});await p.mouse.up()

await p.waitForTimeout(320)
await shot('equipped')
assert.equal((await state()).units[0].gear,52)
await p.tap('#ak56end')
await p.waitForFunction(()=>AK56TurnState().turn===2)
await shot('bot')

let bot=false,turns=1
await p.evaluate(()=>{
 window.panels=0
 const cover=document.querySelector('#akcover')
 new MutationObserver(ms=>{for(const m of ms)if(m.oldValue!==null&&!cover.hidden)panels++}).observe(cover,{attributes:true,attributeFilter:['hidden'],attributeOldValue:true})
})
while((await state()).playing){
 let s=await state()
 assert.equal(s.turn,++turns);assert(turns<=24)
 if(turns===2)assert.equal(s.units[0].hp,69)
 if(turns===3)await p.setViewportSize({width:360,height:800})
 if(turns===5)await p.setViewportSize({width:390,height:844})
 const dims=p.viewportSize()
 if([2,3,5].includes(turns)){
  const gear=turns===2
  await mixed()
  await shot('mixed'+dims.width)
  if(!gear)await allUnits()
  await p.tap('#akOffer')
  await p.tap('.akOfferDialog section button:first-child')
  await shot('offer'+dims.width)
  if(turns===5){
   await p.tap('.akOfferDialog footer button:first-child')
   assert.deepEqual(await state(),s)
  }else{
   await p.tap('.akOfferDialog footer button:last-child')
   const n=await state()
   assert(n.sacrificed&&await p.isDisabled('#akOffer'))
   assert(n.sides.ally.energy>s.sides.ally.energy)
   assert.equal(n.kit.length,s.kit.length-Number(gear))
   assert.equal(n.hand.length,s.hand.length-Number(!gear))
   assert.deepEqual(n.units,s.units)
   s=n
  }
 }
 while(s.nextLane>=0){
  const c=s.hand.find(c=>c.cost<=s.sides.ally.energy)
  if(!c)break
  const lane=await p.locator('.aklane[data-lane="'+s.nextLane+'"]').boundingBox()
  if(!await p.isVisible('.akcard[data-id="'+c.id+'"]'))await allUnits()
  await p.tap('.akcard[data-id="'+c.id+'"]')
  await p.touchscreen.tap(lane.x+lane.width/2,lane.y+lane.height*.71)
  const n=await state();assert.equal(n.hand.length,s.hand.length-1);s=n
 }
 if(s.kit.length&&[2,4,6].includes(turns)){
  await mixed()
  await p.tap('#kitOpen')
  await shot('gear'+dims.width)
  await p.tap('#kitOpen')
  if(await p.locator('#ak328.kitMode').count())await p.tap('#kitOpen')
 }
 if(!bot&&s.units.some(u=>u.team==='enemy'&&u.gear!=null)){bot=true;await shot('enemyGear')}
 if(turns===6)await shot('battle')
 console.log('turn',turns,s.units.map(u=>u.gear??'-').join(','))
 await p.tap('#ak56end')
 await p.waitForFunction(t=>!AK56TurnState().playing||AK56TurnState().turn>t,turns)
}
await shot('result')
assert(bot);assert.equal(await p.evaluate(()=>panels),1)
console.log('OK',turns,(await state()).result)
assert.deepEqual(errors,[])
}finally{await browser.close()}
})()
