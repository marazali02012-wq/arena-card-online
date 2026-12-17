const assert = require('node:assert/strict');
const path = require('node:path');
const {chromium} = require('playwright');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
  try {
    const p=await b.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true});
    const errors=[];p.on('pageerror',e=>errors.push(e.message));
    await p.route('**/*',r=>r.request().url()==='http://ak.local/'?r.fulfill({path:path.resolve(process.argv[2]),contentType:'text/html'}):r.abort());
    await p.addInitScript(()=>{
      new MutationObserver(()=>{
        const el=document.getElementById('af309-boot');
        if(el&&!window.__bootTitle)window.__bootTitle=el.querySelector('strong').textContent;
      }).observe(document,{childList:true,subtree:true});
    });
    await p.goto('http://ak.local/',{timeout:90000});
    const boot=await p.evaluate(()=>({name:window.__bootTitle,hidden:document.getElementById('af309-boot').hidden,backdrop:getComputedStyle(document.getElementById('af309-boot')).backgroundImage,app:document.querySelector('meta[name="application-name"]').content,entry:!!document.querySelector('#afqEntry'),ready:!!document.querySelector('#akHome [data-action="battle"]')}));
    assert.equal(boot.name,'328 ARENA KART','first loading screen must identify Arena Kart');
    assert.equal(boot.app,'328 Arena Kart');
    assert(boot.hidden&&boot.ready&&!boot.entry&&!boot.backdrop.includes('url('));
    const home=p.locator('#akHome');
    await home.locator('[data-page="collection"]').first().tap();
    assert.equal(await home.locator('h2').innerText(),'Kart koleksiyonu');
    await home.locator('[data-page="deck"]').first().tap();
    assert.equal(await home.locator('h2').innerText(),'Savaş destesi');
    await home.locator('[data-armory]').first().tap();
    assert(await p.locator('.kitList').isVisible());
    assert.deepEqual(errors,[]);
    console.log('Arena Kart first boot, offline home, collection, deck and armory: PASS');
  } finally {await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
