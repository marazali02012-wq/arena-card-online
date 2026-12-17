// node r63/tests/field.cjs generated.html
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(process.argv[2], 'utf8');
const start = html.indexOf('const AKLayout=(()=>');
const end = html.indexOf("if(typeof module!=='undefined')module.exports=AKLayout;",start);
const {pack}=new Function(html.slice(start,end)+';return AKLayout')();
for(const [w,h] of [[99,278],[111,451],[121,494]]){
  const centers=[];
  for(const lane of [0,1,2]){
    const cards=['enemy','ally'].map(team=>({id:team,team,lane,primary:true}));
    const empty=pack([],w,h,{},lane);
    const full=pack(cards,w,h,empty.next,lane);
    const [enemy,ally]=full.slots;
    assert(enemy.y-enemy.h/2>=0 && ally.y+ally.h/2<=h);
    assert(ally.y-enemy.y>=enemy.h+17);
    assert.deepEqual(full.slots.map(c=>c.y),empty.vacant.map(c=>c.y));
    assert.equal(pack(cards.slice(1),w,h,full.next,lane).slots[0].y,ally.y);
    centers.push(ally.y);
  }
  assert(centers[0]===centers[2] && centers[1]<centers[0]);
}
console.log('Three fixed ranks and empty-to-full layout passed');
