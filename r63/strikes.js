 // Cache the small, fixed vector silhouettes across battle frames.
 const strikePaths=new Map();
 function paint(c,path,fill,outline){
   if(!strikePaths.has(path))strikePaths.set(path,new Path2D(path));
   const shape=strikePaths.get(path);
   if(outline){
     c.strokeStyle=outline;c.lineJoin='round';c.lineWidth=2.4;c.stroke(shape);
   }
   c.fillStyle=fill;c.fill(shape);
 }
 function halo(c,x,y,r,core,edge){
   const g=c.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,core);g.addColorStop(.4,edge);g.addColorStop(1,'rgba(255,112,20,0)');
   circle(c,x,y,r,g);
 }
 function glint(c,x,y,size){
   c.save();c.translate(x,y);c.scale(size,size);
   paint(c,'M0 -1 Q.08 -.1 .88 0 Q.08 .1 0 1 Q-.08 .1 -.88 0 Q-.08 -.1 0 -1','#fffbe3');
   c.restore();
 }
 function drawBlade(c,u){
   c.rotate(1.12-1.85*u);
   const g=c.createLinearGradient(0,-32,0,9);
   g.addColorStop(0,'rgba(255,125,15,0)');g.addColorStop(.8,'#ffb749ad');g.addColorStop(1,'#fff7c9');
   paint(c,'M-24 -33 Q18 -33 32 7 Q12 -13 -24 -33',g);
   paint(c,'M-9 -31 Q20 -25 32 7 Q18 -22 -9 -31','#fff6b9');
   paint(c,'M-24 -2 L-9 -3 L-9 3 L-24 2 Z','#713834','#321929');
   for(let x=-22;x<-10;x+=4)line(c,[[x,-2],[x+2,2]],'#ffa93d',1.6);
   paint(c,'M-11 -4 L14 -6 L32 0 L14 6 L-11 4Z','#faffff','#1b273a');
   paint(c,'M-10 0 L30 0 L14 5 L-10 3Z','#6486a8');
   paint(c,'M-8 -1 L14 -5 L25 -1 L10 -2Z','#b3e4fa');
   paint(c,'M-13 -3 L-14 -11 L-8 -7 L-6 0 L-8 7 L-14 11 L-13 3Z','#ffbc43','#512738');
   paint(c,'M-14 -10 L-9 -6 L-7 0 L-11 -4Z','#fff4a4');
   circle(c,-10,0,3,'#71311f');circle(c,-10,0,2,'#21e4f9');
   circle(c,-25,0,3.5,'#ffc054');glint(c,13,-4,5+3*u);
 }
 function drawArrow(c){
   paint(c,'M-44 -8 L-30 -7 L-22 0 L-30 7 L-44 8 L-38 0Z','#e97b39','#362237');
   paint(c,'M-43 -7 L-31 -6 L-25 -1 L-37 -1Z','#ffe593');
   line(c,[[-40,0],[3,0]],'#3b2331',5);
   line(c,[[-40,-.5],[3,-.5]],'#ffc56e',2);
   for(let x=-12;x<-6;x+=2)line(c,[[x,-2],[x,2]],'#fff0bc',1);
   paint(c,'M-9 -8 L14 0 L-9 8 L-5 0Z','#f6fbff','#27314c');
   paint(c,'M-5 0 L13 0 L-8 7Z','#7696bb');
   glint(c,7,-1,4);
 }
 function drawEmber(c,u){
   halo(c,-4,0,25,'#ffffad','#ff6b00cf');
   c.save();c.scale(1,1+.1*Math.sin(u*16));
   paint(c,'M9 0 Q8 -17 -19 -10 L-12 -7 Q-32 -7 -51 -18 Q-43 -5 -27 -2 L-43 0 Q-31 6 -17 5 L-29 11 Q3 14 9 0','#ff5717');
   paint(c,'M8 0 Q4 -10 -13 -7 L-7 -4 L-36 -9 Q-24 1 -14 1 L-27 5 Q4 10 8 0','#ffbf20');
   paint(c,'M7 0 Q4 -7 -6 -4 L-16 -5 L-8 -1 L-20 2 Q5 8 7 0','#fffddd');
   c.restore();
   for(let i=0;i<6;i++){
     const p=(u*2+i*.37)%1;
     circle(c,-12-35*p,(i%2?1:-1)*(7+6*p),1.9-p,'#ffce4e');
   }
 }
 // Normal attacks use one canvas pass. The adapter applies HP at 144 ms.
 function drawStrike(c,f,p){
   const t=f.target, a=f.source||t, dx=t.x-a.x, dy=t.y-a.y;
   const scale=clamp(Math.min(t.w,t.h)/94,.66,1.15);
   const elapsed=p*f.life, flight=Math.min(1,elapsed/144);
   const q=clamp((elapsed-144)/(f.life-144),0,1);
   const magic=f.family==='magic', ranged=f.family==='range';
   const ink=magic?'#ff922c':'#ffc65e';
   const light='#fff7d1';
   const angle=Math.atan2(dy,dx);
   c.save();
   // Keep the attack/health strips readable as projectiles cross lanes.
   if(f.strips?.length){
     c.beginPath();
     c.rect(0,0,c.canvas.width,c.canvas.height);
     for(const {x,y,w,h} of f.strips)c.rect(x-w/2,y+h*.58-25,w,27);
     c.clip('evenodd');
   }
   c.translate(t.x,t.y);
   c.scale(scale,scale);
   if(elapsed<144){
     if(!f.still){
       c.rotate(angle);
       const d=Math.hypot(dx,dy)/scale;
       if(magic||ranged){
         c.translate(-d*.82*(1-flight),0);
         if(ranged)drawArrow(c);
         else drawEmber(c,flight);
       }else{
         c.translate(-d*(.72-.56*flight*flight),0);
         drawBlade(c,flight);
       }
     }
   }else{
     if(!f.still){
       c.globalAlpha=(1-q)**2;
       halo(c,0,0,34,light,magic?'#ff591ac9':'#ffb331cf');
       for(let i=0;i<7;i++){
         const phi=i*2.4, radius=(12+22*q)*(i%2?.86:1.08);
         glint(c,radius*Math.cos(phi),radius*Math.sin(phi),4*(1-q));
       }
       c.rotate(angle);
       c.beginPath();
       for(let i=0;i<12;i++){
         const theta=i*Math.PI/6, r=(i%2?6:19)*(1+.55*q);
         c.lineTo(Math.cos(theta)*r,Math.sin(theta)*r);
       }
       c.closePath();c.fillStyle=light;c.fill();
       c.strokeStyle=ink;c.lineWidth=2;c.stroke();
       c.rotate(-angle);
     }
     if(f.amount>0){
       c.globalAlpha=clamp((1-q)*4,0,1);
       c.font='900 19px system-ui';c.textAlign='center';
       c.lineWidth=3.5;c.strokeStyle='#130e21';c.fillStyle='#ff9553';
       const y=-21-(f.still?0:10*q), label='−'+Math.round(f.amount);
       c.strokeText(label,0,y);c.fillText(label,0,y);
     }
   }
   c.restore();
 }
