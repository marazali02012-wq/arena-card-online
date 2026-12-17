const assert=require('node:assert/strict');
const g=new Function(require('fs').readFileSync(__dirname+'/../gear/catalog.js','utf8')+';return AKGear')();
assert.equal(g.items.length,59);
assert.equal(new Set(g.items.map(i=>i.name)).size,59);
assert(g.valid(g.defaults));
assert(!g.valid(Array(8).fill(1)));
for(const item of g.items)for(let color=0;color<5;color++){
 const u={color,atk:11,hp:20,role:'melee'};
 const s={kit:[item.id],board:[u,null,null],energy:item.cost-1};
 assert(!g.equip(s,0,item.id));
 s.energy++;
 const matches=item.color===5||color===item.color;
 assert.equal(g.equip(s,0,item.id),matches);
 assert.equal(s.energy,matches?0:item.cost);
 if(!matches){assert.equal(s.kit.length,1);continue}
 assert.equal(s.kit.length,0);
 assert.equal(u.atk,11+item.atk);
 assert.equal(u.armor,item.armor);
 assert.equal(g.attacks(u).length,item.extra?2:1);
 s.kit=[50];s.energy=10;assert(!g.equip(s,0,50));
 g.damage(u,'magic',2);assert.equal(u.hp,18);assert.equal(u.armor,item.armor);
 g.damage(u,'range',15);assert.equal(u.hp,3+item.armor);assert.equal(u.armor,0);
}
console.log('59 items × 5 colors passed');
