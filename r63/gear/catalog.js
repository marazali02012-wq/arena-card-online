// Equipment is indexed by stable IDs. Keep the saved order independent of display sorting.
const AKGear=(()=>{
 const colors=[
  ['Kızıl','#ff8c79'],['Mavi','#70c9ff'],['Sarı','#ffcf60'],
  ['Yeşil','#78dfa1'],['Mor','#d8a0ff'],['Gümüş','#e0e8f6']
 ];
 const families=[
  ['Kor Eldiveni','Köz Miğferi','Alaz Pelerini','Lav Zırhı','Ejder Yüreği','Kızıl Siper','Yanardağ Mührü','Kül Kılıcı','Alev Yayı','Güneş Asası'],
  ['Gelgit Eldiveni','Ayaz Miğferi','Sis Pelerini','Buzul Zırhı','Kutup Yüreği','Fiyort Siperi','Kırağı Mührü','Dalga Kılıcı','Dolu Yayı','Tipi Asası'],
  ['Şafak Eldiveni','Kehribar Miğfer','Kum Pelerini','Altın Zırh','Çöl Yüreği','Gün Siperi','Yıldız Mührü','Şimşek Kılıcı','Ufuk Yayı','Şafak Asası'],
  ['Diken Eldiveni','Meşe Miğferi','Yosun Pelerini','Kök Zırhı','Orman Yüreği','Çınar Siperi','Sarmaşık Mührü','Çalı Kılıcı','Şahin Yayı','Filiz Asası'],
  ['Gölge Eldiveni','Alaca Miğfer','Gece Pelerini','Ay Zırhı','Boşluk Yüreği','Tutulma Siperi','Rüya Mührü','Hilal Kılıcı','Kuzgun Yayı','Yankı Asası'],
  ['Gezgin Eldiveni','Kutup Miğferi','Bulut Pelerini','Çelik Zırh','Kristal Yürek','Ayna Siperi','Birlik Mührü','Kuyruklu Yıldız','Turna Yayı']
 ];
 // Base energy, reinforcement, armor and a separate printed attack.
 const stats=[[1,2,0],[1,0,6],[1,1,3],[2,0,12],[2,3,3],[2,1,9],[2,2,6],
              [2,0,3,'melee',5],[2,0,3,'range',5],[2,0,0,'magic',4]];
 const items=families.flatMap((names,color)=>names.map((name,shape)=>{
   const [cost,atk,armor,extra=null,power=0]=stats[shape];
   return Object.freeze({id:color*10+shape,name,color,shape,cost:cost+Number(color===5),atk,armor,extra,power});
 }));
 const defaults=[52,0,11,22,30,42,55,58];
 const valid=ids=>Array.isArray(ids)&&ids.length===8&&new Set(ids).size===8&&ids.every(id=>Number.isInteger(id)&&items[id]);
 const colorOf=role=>/magic|mage|heal|support/.test(role)?4:/ranged|arch|gun/.test(role)?3:
   role==='tank'?1:role==='skirmisher'?2:0;
 const slots={melee:'ön',range:'arka',magic:'her yuva'};
 function reason(side,pos,id){
   const unit=side.board[pos],g=items[id];
   if(!Number.isInteger(pos)||!unit||unit.hp<=0)return 'Önce sahaya bir kart yerleştir';
   if(unit.gear!=null)return 'Ekipman yuvası dolu';
   if(!g||!side.kit.includes(id))return 'Ekipman elde yok';
   if(g.color!==5&&unit.color!==g.color)return 'Renk uyuşmuyor';
   if(side.energy<g.cost)return 'Yetersiz enerji';
   return '';
 }
 function equip(side,pos,id){
   if(reason(side,pos,id))return false;
   const unit=side.board[pos],g=items[id];
   side.energy-=g.cost;
   side.kit.splice(side.kit.indexOf(id),1);
   unit.gear=id;
   unit.armor=g.armor;
   unit.atk+=g.atk;
   return true;
 }
 function attacks(unit){
   const g=items[unit.gear];
   const list=[{role:unit.role,power:unit.atk}];
   if(g?.extra)list.push({role:g.extra,power:g.power});
   return list;
 }
 function damage(v,role,power){
   const absorbed=role==='magic'?0:Math.min(power,v.armor||0);
   if(absorbed)v.armor-=absorbed;
   v.hp-=power-absorbed;
   return absorbed;
 }
 // Spend only on a legal target after deployment. Preserve energy when no item helps.
 function bot(side,opponents,priority){
   for(let p=0;p<3;p++){
     const u=side.board[p];
     if(!u)continue;
     const can=role=>priority(role,p).some(i=>opponents[i]);
     let best=null,score=0;
     for(const id of side.kit){
       if(reason(side,p,id))continue;
       const g=items[id];
       if(g.extra&&!can(g.extra))continue;
       const value=((can(u.role)?g.atk:0)+(g.extra?g.power:0)+g.armor/4)/g.cost;
       if(value>score){score=value;best=id}
     }
     if(best!==null)equip(side,p,best);
   }
 }
 const storageKey='arenaKart.r63.kit.v1';
 let current;
 function load(){
   if(!current){
     try{current=JSON.parse(localStorage.getItem(storageKey))}catch{}
     if(!valid(current))current=defaults.slice();
   }
   return current.slice();
 }
 function save(ids){
   if(!valid(ids))return false;
   current=ids.slice();
   try{localStorage.setItem(storageKey,JSON.stringify(ids));return true}catch{return false}
 }
 return {items,colors,defaults,valid,load,save,colorOf,slots,reason,equip,attacks,damage,bot};
})();
