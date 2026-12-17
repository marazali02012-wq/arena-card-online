"""Apply equipment to the active R63 engine, adapter and battle renderer."""
from pathlib import Path

ROOT = Path(__file__).with_name('gear')


def integrate(data):
    start = data.index(b'const AKFX=(()=>')
    end = data.index(b'</script>', start)
    js = data[start:end].decode()

    def edit(old, new):
        nonlocal js
        if js.count(old) != 1:
            raise ValueError(f'Expected one R63 anchor: {old}')
        js = js.replace(old, new)

    edit('function create(deckA,deckB){', 'function create(deckA,deckB,kit=[]){')
    edit('return {draw:cards.slice(4)', 'return {kit:AKGear.valid(kit)?kit.slice():[],draw:cards.slice(4)')
    edit('const target=priority(u.role,p);', 'for(const {role,power} of AKGear.attacks(u)){\n      const target=priority(role,p);')
    edit('if(k===undefined)return;\n      const v=t.board[k];v.hp-=u.atk;', '''if(k===undefined)continue;
      const v=t.board[k],absorbed=AKGear.damage(v,role,power);''')
    edit('damage:u.atk,remaining:', 'role,absorbed,armor:v.armor||0,damage:power-absorbed,remaining:')
    edit('removeSlot(t.board,k);promote(t);}', 'removeSlot(t.board,k);promote(t);}\n      }')
    edit("strike(b,a,'enemy');", "AKGear.bot(b,a.board,priority);strike(b,a,'enemy');")
    edit('  function end(expected){', '''  function sacrifice(side,kind,id){
      if(side.spentTurn===turn||side.energy>=maxEnergy)return false;
      const gear=kind==='gear';
      if(!gear&&kind!=='unit')return false;
      const list=gear?side.kit:side.hand;
      const i=gear?list.indexOf(id):list.findIndex(c=>c.instance===id);
      if(i<0)return false;
      const cost=gear?AKGear.items[id].cost:list[i].cost;
      if(!Number.isFinite(cost)||cost<=0)return false;
      list.splice(i,1);
      side.energy=Math.min(maxEnergy,side.energy+cost);
      side.spentTurn=turn;
      return true;
  }
  function end(expected){''')
    edit('for(const move of choose(b,a.board,turn)){', '''let moves=choose(b,a.board,turn);
    if(!moves.length&&!b.board.some(Boolean)&&b.hand.length&&!b.hand.some(c=>c.cost<=b.energy)){
      const options=b.kit.map(id=>AKGear.items[id]).sort((x,y)=>x.cost-y.cost);
      for(const item of options){
        const energy=Math.min(maxEnergy,b.energy+item.cost);
        const plan=choose({...b,energy},a.board,turn);
        if(plan.length&&sacrifice(b,'gear',item.id)){
          moves=plan;
          break;
        }
      }
    }
    for(const move of moves){''')
    edit('snapshot,play:(h,p,token)', """snapshot,
    sacrifice:(kind,id,token)=>!finished&&phase==='plan'&&token===turn&&sacrifice(a,kind,id),
    equip:(pos,id,token)=>!finished&&phase==='plan'&&token===turn&&AKGear.equip(a,pos,id),
    play:(h,p,token)""")
    edit('damage+=Math.min(u.atk,v.hp);\n       if((v.hp-=u.atk)<=0)', '''const hp=v.hp;
       AKGear.damage(v,u.role,u.atk);
       damage+=hp-Math.max(0,v.hp);
       if(v.hp<=0)''')
    edit('return c&&d?{id,name:c.name', 'return c&&d?{id,color:AKGear.colorOf(r),name:c.name')
    edit('g=AK38Turn.create(a,enemy);', 'g=AK38Turn.create(a,enemy,AKGear.load());')
    edit('type:c.id,team,lane:visual(p)', 'type:c.id,active:AK38Turn.priority(c.role,p).length>0,extraActive:AK38Turn.priority(AKGear.items[c.gear]?.extra,p).length>0,color:c.color,gear:c.gear,armor:c.armor||0,team,lane:visual(p)')
    edit('return {playing,paused:s.phase', 'return {playing,sacrificed:s.a.spentTurn===s.turn,kit:s.a.kit.slice(),paused:s.phase')
    edit('return {id:++seq,kind,source:', 'return {id:++seq,kind,family:e.role,absorbed:e.absorbed,source:')
    edit("target.hp=hit.remaining;changed();", "target.hp=hit.remaining;target.armor=hit.armor;changed();")
    edit("return {start,state,preview,play,end,quit,fx()", """function equip(lane,id,turn,instance){
   const s=state();
   if(!s.turnReady||s.turn!==turn||!s.units.some(u=>u.team==='ally'&&u.lane===lane&&u.id===instance))return false;
   return g.equip(lanes[lane],id,turn);
 }
 function sacrifice(kind,id,turn){
   if(!state().turnReady)return false;
   const key=kind==='unit'?internal().a.hand.find(c=>handID(c)===id)?.instance:id;
   return g.sacrifice(kind,key,turn);
 }
 return {start,state,preview,play,equip,sacrifice,end,quit,fx()""")
    edit("items.push({family,strips", "items.push({family:e.family||family,absorbed:e.absorbed,strips")
    edit("if(f.amount>0){", "if(f.amount>0||f.absorbed){")
    edit("label='−'+Math.round(f.amount)", """label=f.amount?'−'+Math.round(f.amount):'Blok';
       if(!f.amount)c.fillStyle='#aaeaff'""")
    return data[:start] + (ROOT/'catalog.js').read_bytes() + js.encode() + data[end:]


def interface(data):
    def once(old, new):
        nonlocal data
        if data.count(old.encode()) != 1:
            raise ValueError(old)
        data = data.replace(old.encode(), new.encode())

    root = "(()=>{const root=document.createElement('div');root.id='ak328';"
    once(root, (ROOT/'view.js').read_text()+'\n'+root)
    once('<div class="akspells"><button type="button" id="ak56end"',
         '<div class="akspells"><button type="button" id="kitOpen">EKİPMAN</button><button type="button" id="akOffer">FEDA</button><button type="button" id="ak56end"')
    once('<div class="akhand"></div>', '<div class="kitRow"><div class="kitTray"></div><div class="akhand"></div></div>')
    once('let ak17Drag=null,ak17Suppress=0;', 'let ak17Drag=null,ak17Suppress=0;\n'+(ROOT/'battle.js').read_text())
    once('if(api().end()){pick=null;', 'if(api().end()){closeKit();pick=null;')
    once('function clear(){ak20Close();','function clear(){closeKit();ak20Close();')
    once('if(!s.playing){ak20Close();ak17Cancel();', 'if(!s.playing){closeKit();ak20Close();ak17Cancel();')
    once('const displayed=AKLayout.handSlots(s.hand,handMemory);','showKit(s);const displayed=AKLayout.handSlots(s.hand,handMemory);')
    once('for(const c of s.hand){const el=root.querySelector', '''if(root.classList.contains('kitMixed')){
 const slots=[...$('.akhand').children];
 const visible=slots.filter(el=>el.dataset.id).slice(0,2);
 for(const el of slots)if(!el.dataset.id&&visible.length<2)visible.push(el);
 for(const el of slots)el.classList.toggle('kitHidden',!visible.includes(el));
}
for(const c of s.hand){const el=root.querySelector''')
    once('const el=v.el;el.style.left=', 'const el=v.el;AKArmory.socket(el,u);el.style.left=')
    once('12 deste · 4 el · 3 ana yuva</p>', """12 birlik · 8 ekipman · 3 yuva</p>${btn('Ekipman · 59','data-armory="1"','')}""")
    once('if(d.action===\'battle\'){start();return}', "if(d.armory){AKArmory.editor();return}if(d.action==='battle'){start();return}")
    once('Başlangıçta 4 el kartı, 8 yedek.</p>', """Başlangıçta 4 el kartı, 8 yedek.</p>${btn('Ekipman destesi','data-armory="1"','')}""")
    idx = data.rindex(b'</body>')
    return data[:idx]+b'<style>'+(ROOT/'layout.css').read_bytes()+b'</style>'+data[idx:]
