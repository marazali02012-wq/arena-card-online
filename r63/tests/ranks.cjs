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
await p.evaluate(()=>AKGear.save([37,38,11,22,30,42,55,58]))
await p.click('#akHome [data-action=battle]')
await p.waitForFunction(()=>AK56TurnState().turnReady)
const lane=await p.locator('.aklane[data-lane="1"]').boundingBox()
const drop=()=>p.touchscreen.tap(lane.x+lane.width/2,lane.y+lane.height*.74)
await p.tap('.akcard[data-id="2"]')
await drop()
await p.tap('#kitOpen')
await p.tap('.kitTray [data-gear="37"]')
await drop()
const card=p.locator('.akunit:not(.enemy)')
assert.equal(await card.locator('.kitExtra:not(.kitBlocked)').count(),1)
assert.equal(await card.evaluate(el=>el.classList.contains('kitIdle')),true)
for(const [width,height] of [[320,568],[360,800],[390,844]]){
 await p.setViewportSize({width,height})
 await p.waitForTimeout(450)
 await shot('rank'+width)
 assert(await card.evaluate(el=>getComputedStyle(el.querySelector('.akvalues b'),'::after').content!=='none'))
}
assert.deepEqual(errors,[])
console.log('Inactive ranged attack with active melee equipment passed')
}finally{await browser.close()}
})()
