const kitButton=$('#kitOpen'),kitTray=$('.kitTray');
let kitPage=-1,gearPick=null,kitKey='',kitDrag=null;
function closeKit(){
 kitPage=-1;gearPick=null;kitKey='';kitTray.replaceChildren();
 kitDrag?.ghost?.remove();kitDrag=null;
 root.classList.remove('kitMode');
 for(const el of root.querySelectorAll('.kitValid'))el.classList.remove('kitValid');
}
function showKit(s){
 if(!s.turnReady||!s.kit.length)closeKit();
 kitButton.disabled=!s.turnReady||!s.kit.length;
 const pages=Math.ceil(s.kit.length/4);
 text('#kitOpen',kitPage<0?'EKİPMAN · '+s.kit.length:kitPage+1<pages?'DİĞERLERİ ›':'‹ BİRLİKLER');
 if(kitPage<0)return;
 root.classList.add('kitMode');
 const key=JSON.stringify([s.kit,kitPage,gearPick,s.sides.ally.energy]);
 if(kitKey===key)return;
 kitKey=key;
 kitTray.innerHTML=s.kit.slice(kitPage*4,kitPage*4+4).map(id=>AKArmory.card(AKGear.items[id],id===gearPick)).join('');
 for(const card of kitTray.children){
   card.classList.toggle('kitPoor',AKGear.items[+card.dataset.gear].cost>s.sides.ally.energy);
 }
 const g=AKGear.items[gearPick];
 for(const lane of root.querySelectorAll('.aklane')){
   const unit=s.units.find(u=>u.team==='ally'&&u.lane===+lane.dataset.lane);
   lane.querySelector('.akunit:not(.enemy)')?.classList.toggle('kitValid',
     !!g&&unit?.gear==null&&(g.color===5||unit?.color===g.color)&&s.sides.ally.energy>=g.cost);
 }
}
kitButton.onclick=()=>{
 const s=api().state();if(!s.turnReady)return;
 pick=spell=null;gearPick=null;ak17Cancel();
 if(++kitPage>=Math.ceil(s.kit.length/4))closeKit();
 refresh();status(kitPage<0?'Birlik seç':'Ekipman seç · Karta dokun veya sürükle');
};
function selectGear(id){
 const s=api().state();if(!s.turnReady||!s.kit.includes(id))return;
 gearPick=id;showKit(s);
 const g=AKGear.items[id];
 const msg=AKGear.colors[g.color][0]+' · '+AKArmory.stats(g);
 status(s.sides.ally.energy<g.cost?'Yetersiz enerji · '+msg:msg);
}
function useGear(x,y){
 const s=api().state(),lane=document.elementFromPoint(x,y)?.closest('.aklane');
 if(!s.turnReady||!lane||gearPick===null)return;
 const r=lane.getBoundingClientRect(),n=+lane.dataset.lane;
 if(y<r.top+r.height/2)return status('Yalnız kendi kartına takabilirsin');
 const u=s.units.find(z=>z.team==='ally'&&z.lane===n);
 const side={board:[u],kit:s.kit,energy:s.sides.ally.energy};
 const reason=AKGear.reason(side,0,gearPick);
 if(reason)return status(reason);
 const item=AKGear.items[gearPick];
 if(!api().equip(n,gearPick,s.turn,u.id))return status('Hamle geçersiz');
 closeKit();refresh();status(item.name+' takıldı');
}
kitTray.addEventListener('click',e=>{
 const b=e.target.closest('[data-gear]');
 if(b&&performance.now()>=ak17Suppress)selectGear(+b.dataset.gear);
});
kitTray.addEventListener('pointerdown',e=>{
 const b=e.target.closest('[data-gear]');
 if(!b||!e.isPrimary||e.button>0)return;
 ak17Suppress=0;kitDrag={id:+b.dataset.gear,pointer:e.pointerId,x:e.clientX,y:e.clientY,b};
});
window.addEventListener('pointermove',e=>{
 const d=kitDrag;if(!d||d.pointer!==e.pointerId)return;
 if(!d.ghost){
   if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return;
   d.ghost=d.b.cloneNode(true);d.ghost.classList.add('kitFloat');root.append(d.ghost);
   selectGear(d.id);
 }
 d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px';
});
function endGearDrag(e){
 const d=kitDrag;if(!d||d.pointer!==e.pointerId)return;
 kitDrag=null;if(!d.ghost)return;
 d.ghost.remove();ak17Suppress=performance.now()+350;
 if(e.type==='pointerup')useGear(e.clientX,e.clientY);
}
window.addEventListener('pointerup',endGearDrag);
window.addEventListener('pointercancel',endGearDrag);
window.addEventListener('blur',()=>{kitDrag?.ghost?.remove();kitDrag=null});
root.addEventListener('click',e=>{
 const lane=e.target.closest('.aklane');if(!lane||!started)return;
 const s=api().state();
 if(!s.turnReady||pick!==null||spell!==null||e.target.closest('.ak19overflow'))return;
 if(kitPage>=0&&gearPick!==null){
   e.stopImmediatePropagation();
   if(performance.now()>=ak17Suppress)useGear(e.clientX,e.clientY);
   return;
 }
 const enemy=e.clientY<lane.getBoundingClientRect().top+lane.clientHeight/2;
 const u=s.units.find(z=>z.team===(enemy?'enemy':'ally')&&z.lane===+lane.dataset.lane);
 if(!u)return;
 e.stopImmediatePropagation();
 const g=AKGear.items[u.gear];
 if(g)return status(g.name+' · '+(u.armor||0)+' zırh · '+(g.extra?'Ek '+g.power+' ('+AKGear.slots[g.extra]+')':'+'+g.atk+' saldırı'));
 if(!enemy&&kitPage<0&&s.kit.length)kitButton.click();
 status(AKGear.colors[u.color][0]+' veya gümüş · Boş yuva');
},true);
