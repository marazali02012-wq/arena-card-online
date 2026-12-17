// node tests/strikes.cjs path/to/generated.html
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(process.argv[2], 'utf8');
const code = html.slice(html.indexOf('const AKFX=(()=>'), html.indexOf('const AK38Turn='));
assert(!code.includes('flight-i*.055'));
const fx = new Function('Path2D',code+';return AKFX')(class {});
for (const family of ['melee','range','magic']) {
  for (const still of [false,true]) {
    for (const elapsed of [0,85,143,144,220,350]) {
      let depth=0, marks=0, clipped=false;
      const labels=[];
      const ctx = new Proxy({
        canvas:{width:320,height:568},
        clip(rule){assert.equal(rule,'evenodd');clipped=true},
        save(){depth++}, restore(){depth--},
        fillText(label){labels.push(label)},
        createRadialGradient(){return {addColorStop(){}}}, createLinearGradient(){return {addColorStop(){}}},
        stroke(){marks++}, fill(){marks++}
      },{get(obj,key){return obj[key]??((...args)=>{
        for(const arg of args)if(typeof arg==='number')assert(Number.isFinite(arg));
      })}});
      fx.draw(ctx,{kind:'damage', family, still, life:380, amount:17,
        strips:[{x:140,y:110,w:76,h:110}],source:{x:70,y:260},target:{x:140,y:110,w:76,h:110}},elapsed/380);
      assert(clipped);assert.equal(depth,0);
      assert.deepEqual(labels,elapsed<144?[]:['−17']);
      assert.equal(marks>0,!still);
    }
  }
}
console.log('36 strike samples passed');
assert(!html.includes('reaction.shatter(v.el)'));
for (const still of [true,false]) {
  let fragments=0, depth=0;
  const gradient={addColorStop(){}};
  const ctx=new Proxy({
    save(){depth++},restore(){depth--},
    createRadialGradient(){return gradient},
    createLinearGradient(){return gradient},
    rotate(){fragments++}
  },{get(obj,key){return obj[key]??(()=>{})}});
  fx.draw(ctx,{kind:'death',seed:42,still,target:{x:150,y:220,w:92,h:130}},.25);
  assert.equal(fragments,still?0:8);
  assert.equal(depth,0);
}
console.log('Stone fragments and reduced motion passed');
