const AKArmory=(()=>{
 const {items,colors,slots,load,save,defaults}=AKGear;
 const shapes=[
  '<path fill="#96522b" d="M15 54 9 37 5 26Q9 21 15 28L18 31 14 13Q18 8 22 11L26 23 24 6Q29 3 32 7L35 21 36 8Q42 6 43 11L44 24 49 16Q56 15 55 21L50 44 42 53Z"/><path fill="#f9bd54" d="M14 27 48 22 46 36 25 44Z M16 48 46 41 49 53 19 60Z"/><path fill="#ffedaa" d="M22 29 33 25 40 30 31 38Z"/>',
  '<path fill="#ccd9e3" d="M7 41Q4 14 30 10Q57 12 57 40L49 58 38 51 45 33 34 38 32 56 28 56 26 38 14 33 23 53 12 58Z"/><path fill="#7084ab" d="M33 14Q51 15 54 32L37 28Z"/><path fill="#ffbd4d" d="M26 7 37 4 34 31 32 49 27 30Z M6 27 28 30 32 38 10 33Z M35 30 58 26 57 33 34 37Z"/>',
  '<path fill="currentColor" d="M20 11Q30 2 43 11L47 21Q45 38 60 51Q44 48 33 58L21 52 4 56Q12 41 16 21Z"/><path fill="#242342" opacity=".75" d="M18 22 33 15 44 22 33 28 39 53 25 48 20 49 27 27Z"/><path fill="#ffcf73" d="M16 19 32 25 46 18 44 24 31 32 17 25Z"/>',
  '<path fill="#778bb3" d="M5 23 9 11 23 6Q32 19 41 6L56 11 60 23 49 29 48 51 32 60 15 51 14 29Z"/><path fill="#d4e6fa" d="M14 18 32 24 50 18 45 36 32 45 18 36Z"/><path fill="#e7a341" d="M4 22 9 10 21 9 13 24Z M43 9 55 10 60 22 51 24Z M18 42 32 49 46 42 46 48 32 56 18 48Z"/>',
  '<path fill="#e69642" d="M32 3 55 18 49 44 32 61 14 44 9 18Z"/><path fill="currentColor" d="M32 9 49 21 43 42 32 52 20 42 15 21Z"/><path fill="#fff6c9" d="M18 22 32 10 27 29 20 39Z"/><path fill="#522444" d="M27 29 48 21 32 52Z"/>',
  '<path fill="#e5b558" d="M5 12 32 4 59 12 54 39Q50 51 32 61Q14 51 10 39Z"/><path fill="#3b4f74" d="M11 16 32 10 53 16 48 38 32 54 16 38Z"/><path fill="#a3b7d0" d="M32 10 53 16 48 38 32 54Z"/><path fill="currentColor" d="M32 14 43 29 32 44 21 29Z"/>',
  '<path fill="#694022" d="M9 10 34 5 54 12 55 51 31 58 9 50Z"/><path fill="currentColor" d="M11 14 32 9 49 14 49 46 32 51 11 46Z"/><path fill="#f9ce72" d="M11 14 19 12 19 47 11 46Z M34 17 39 27 47 31 39 35 34 44 30 35 22 31 30 27Z"/>',
  '<path fill="#87401d" d="M6 54 25 35 31 41 13 60Z"/><path fill="#effaff" d="M17 36 43 10 60 4 54 21 29 47Z"/><path fill="#829cc4" d="M23 41 59 5 54 21 29 47Z"/><path fill="#f8bc4f" d="M10 26 25 34 40 50 36 56 9 29Z"/><circle cx="23" cy="40" r="5" fill="currentColor"/>',
  '<path fill="none" stroke="#f3f2db" d="M6 10 54 58 M11 54 58 7"/><path fill="#ec9d47" d="M5 7Q48 6 57 60L46 47Q39 25 18 19Z"/><path fill="#e2faff" d="M43 10 60 4 54 21 49 15Z M7 43 19 44 21 57 6 59Z"/>',
  '<path fill="#e3ac53" d="M5 54 40 19 46 24 11 60Z M27 12 37 20 52 23 60 13 57 29 42 33 30 24Z"/><path fill="currentColor" d="M34 9 48 3 56 12 47 22 37 19Z"/><path fill="#fff8c8" d="M36 10 48 4 41 15Z"/>'
 ];
 // Faceted inlays and different metal finishes distinguish each color in the socket.
 const metals=['#f7ad72','#b8edff','#ffe371','#86e6a4','#efa2ff','#edf4ff'];
 const icons=items.map(g=>`<svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="#251529" stroke-width="2" stroke-linejoin="round" style="color:${colors[g.color][1]}">${shapes[g.shape].replace(/#f9bd54|#ffbd4d|#e7a341|#e5b558|#f9ce72|#f8bc4f|#ec9d47|#e3ac53/g,metals[g.color])}<path fill="#fff9ce" stroke="none" d="M12 4 14 10 20 12 14 14 12 20 10 14 4 12 10 10Z"/></svg>`);
 function stats(g){
   return [g.atk&&'+'+g.atk+' saldırı',g.armor&&'+'+g.armor+' zırh',g.extra&&'Ek '+g.power+' '+({melee:'yakın',range:'ok',magic:'büyü'})[g.extra]+' ('+slots[g.extra]+')'].filter(Boolean).join(' · ');
 }
 function card(g,selected=false){
   const [name,ink]=colors[g.color];
   const short=[g.atk&&'⚔'+g.atk,g.armor&&'⬡'+g.armor,g.extra&&({melee:'⚔',range:'➶',magic:'✦'})[g.extra]+g.power].filter(Boolean).join(' ');
   return `<button type="button" class="kitCard" data-gear="${g.id}" style="--tone:${ink}" aria-pressed="${selected}" aria-label="${g.name}, ${name}, ${stats(g)}, ${g.cost} enerji"><span class="kitGem">${g.cost}</span><span class="kitArt">${icons[g.id]}</span><strong>${g.name}</strong><small>${short}</small></button>`;
 }
 function editor(){
   const dlg=document.createElement('dialog');
   dlg.id='kitEditor';
   dlg.setAttribute('aria-label','Ekipman destesi');
   document.body.append(dlg);
   const draft=load();
   let filter=-1,focus=draft[0];
   const menu=window.ArenaKart328.menu();
   const counts=colors.map((_,i)=>menu.deck.filter(t=>AKGear.colorOf(AKIcons.role(t))===i).length);
   function paint(){
     const g=items[focus],added=draft.includes(focus);
     const top=dlg.querySelector('.kitList')?.scrollTop||0;
     dlg.innerHTML=`<header><div><small>CEPHANELİK · 59 EKİPMAN</small><h2>Ekipman destesi · ${draft.length}/8</h2></div><button data-do="close" aria-label="Kapat">✕</button></header>
      <div class="kitBelt">${draft.map(id=>`<button data-gear="${id}" aria-label="${items[id].name}" style="--tone:${colors[items[id].color][1]}">${icons[id]}</button>`).join('')}</div>
      <div class="kitInfo"><div><strong style="color:${colors[g.color][1]}">${g.name}</strong> · ${g.cost} enerji<br>${stats(g)}<br>${g.color===5?'Gümüş · Her karta uyar':colors[g.color][0]+' · Destende '+counts[g.color]+' uyumlu kart'}</div><button data-do="toggle" ${!added&&draft.length===8?'disabled':''}>${added?'Çıkar':draft.length===8?'Önce çıkar':'Ekle'}</button></div>
      <div class="kitHelp">Üstten bir eşya seçip çıkar, ardından yenisini ekle. Aynı renk veya gümüş kullan. Büyü zırhı geçer.</div>
      <div class="kitTabs">${['Tümü',...colors.map(c=>c[0])].map((s,i)=>`<button data-color="${i-1}" aria-pressed="${filter===i-1}">${s}</button>`).join('')}</div>
      <div class="kitList">${items.filter(x=>filter<0||x.color===filter).map(x=>card(x,draft.includes(x.id))).join('')}</div>
      <footer><button data-do="reset">Başlangıç</button><button data-do="save" ${draft.length!==8?'disabled':''}>Desteyi kaydet</button></footer>`;
     dlg.querySelector('.kitList').scrollTop=top;
   }
   dlg.onclick=e=>{
     const b=e.target.closest('button');if(!b)return;
     const d=b.dataset;
     if(d.do==='close')return dlg.close();
     if(d.do==='save'){
       if(!save(draft)){b.textContent='Bu oturumda kaydedildi';return}
       return dlg.close();
     }
     if(d.do==='reset'){draft.splice(0,8,...defaults);focus=draft[0];filter=-1}
     if(d.do==='toggle'){
       const i=draft.indexOf(focus);
       if(i>=0)draft.splice(i,1);else if(draft.length<8)draft.push(focus);
     }
     if(d.color!=null){
       filter=+d.color;
       focus=filter===-1?0:filter*10;
     }
     if(d.gear!=null)focus=+d.gear;
     paint();
     if(d.color!=null)dlg.querySelector('.kitList').scrollTop=0;
   };
   dlg.onclose=()=>dlg.remove();
   paint();dlg.showModal();
 }
 function socket(el,u){
   const socket=el.querySelector('.akSocket'),key=[u.color,u.gear,u.armor,u.active,u.extraActive].join('/');
   if(socket.dataset.key===key)return;
   socket.dataset.key=key;
   const g=items[u.gear];
   el.classList.toggle('kitIdle',!u.active);
   el.querySelector('.kitExtra')?.remove();
   if(g?.extra){
     const badge=document.createElement('b');
     badge.className='kitExtra'+(u.extraActive?'':' kitBlocked');
     badge.textContent=({magic:'✦',range:'➶',melee:'⚔'})[g.extra]+g.power;
     badge.title=AKGear.slots[g.extra]+(u.extraActive?' · Etkin':' · Bu konumda pasif');
     el.append(badge);
   }
   socket.style.setProperty('--tone',colors[u.color][1]);
   socket.innerHTML=g?icons[g.id]:'';
   socket.classList.toggle('filled',!!g);
   socket.title=g?g.name+' · '+stats(g):colors[u.color][0]+' · Boş yuva';
   el.querySelector('.kitArmor')?.remove();
   if(u.armor){
     const badge=document.createElement('b');badge.className='kitArmor';
     badge.textContent=u.armor;el.append(badge);
   }
 }
 return {editor,card,socket,stats};
})();
