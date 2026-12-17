const assert=require('node:assert/strict'), path=require('node:path'), fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try {
for(const [width,height] of [[320,568],[390,844]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const input=path.resolve(process.argv[2]);await p.route('**/*',r=>r.request().url()==='http://ak.local/'?r.fulfill({path:input,contentType:'text/html'}):r.abort());
 await p.goto('http://ak.local/',{timeout:90000});await p.locator('#akHome [data-action=battle]').tap();
 await p.locator('.akcard:visible').first().tap();
 const lane=await p.locator('.aklane[data-lane="1"]').boundingBox();
 await p.touchscreen.tap(lane.x+lane.width/2,lane.y+lane.height*.74);
 const result=await p.evaluate(()=>{
  const root=document.querySelector('#ak328'), snap=()=>JSON.stringify(AK56TurnState());
  const state=snap(), tree=root.innerHTML;
  const obs=new MutationObserver(()=>{});
  obs.observe(root,{childList:true,attributes:true,characterData:true,subtree:true});
  for(let i=0;i<5;i++)document.dispatchEvent(new Event('ak58-turn-changed'));
  const muts=obs.takeRecords();
  obs.disconnect();
  return {n:muts.length,state:snap()===state,tree:root.innerHTML===tree,placed:AK56TurnState().units.filter(x=>x.team==='ally').length};
 });
 const image=await p.screenshot();fs.writeFileSync(process.argv[3]+'-'+width+'.png',image);
 console.log(width,result);assert.equal(result.placed,1);assert(result.state&&result.tree);assert.deepEqual(errs,[]);
 if (process.env.R65_GATE) assert.equal(result.n,0,'unchanged refresh should not write battle DOM');
 await p.close();
}
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
