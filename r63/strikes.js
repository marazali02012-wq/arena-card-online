 // Normal attacks use one canvas pass. The adapter applies HP at 144 ms.
 function drawStrike(c,f,p){
   const t=f.target, a=f.source||t, dx=t.x-a.x, dy=t.y-a.y;
   const scale=clamp(Math.min(t.w,t.h)/94,.66,1.15);
   const elapsed=p*f.life, flight=Math.min(1,elapsed/144);
   const q=clamp((elapsed-144)/(f.life-144),0,1);
   const magic=f.family==='magic', ranged=f.family==='range';
   const ink=magic?'#a68aff':ranged?'#59e4d4':'#ff962c';
   const light=magic?'#f8daff':ranged?'#e0ffef':'#fff5b5';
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
         c.translate(-d*.74*(1-flight),0);
         const tail=Math.min(50,d*flight*.72);
         const g=c.createLinearGradient(-tail,0,0,0);
         g.addColorStop(0,'transparent');
         g.addColorStop(1,ink);
         line(c,[[-tail,0],[0,0]],g,magic?6:3);
         if(ranged){
           line(c,[[-19,0],[3,0]],light,2);
           line(c,[[-7,-5],[4,0],[-7,5]],ink,3);
           line(c,[[-5,-3],[4,0],[-5,3]],'#fff',1.4);
           line(c,[[-22,-4],[-17,0],[-22,4]],light,2);
         }else{
           c.rotate(flight*4);
           c.strokeStyle=ink;c.lineWidth=2;
           c.beginPath();c.ellipse(0,0,11,5,0,0,Math.PI*2);c.stroke();
           circle(c,0,0,6,ink);circle(c,0,0,3.5,'white');
           circle(c,11,0,2,light);circle(c,-11,0,2,light);
         }
       }else{
         c.translate(-Math.min(60,d*.45)*(1-flight),0);
         c.rotate(-.85+flight*1.3);
         c.beginPath();c.moveTo(-14,-29);
         c.quadraticCurveTo(22,0,-14,29);
         c.quadraticCurveTo(8,0,-14,-29);
         c.fillStyle=ink;c.fill();
         c.beginPath();c.moveTo(-14,-29);c.quadraticCurveTo(22,0,-14,29);
         c.strokeStyle=light;c.lineWidth=2;c.stroke();
       }
     }
   }else{
     if(!f.still){
       c.globalAlpha=(1-q)**2;
       if(magic){
         circle(c,0,0,9+q*30,ink,2);
         circle(c,0,0,6+q*21,light,1);
       }
       c.save();c.rotate(angle);
       const n=magic?6:ranged?4:8;
       for(let i=0;i<n;i++){
         c.rotate(2*Math.PI/n);
         const r=4+q*24, len=(i%2?9:19)*(1-q);
         line(c,[[r,0],[r+len,0]],ink,3);
         line(c,[[r,0],[r+len*.75,0]],light,1.5);
       }
       c.restore();
     }
     if(f.amount>0){
       c.globalAlpha=clamp((1-q)*4,0,1);
       c.font='900 16px system-ui';c.textAlign='center';
       c.lineWidth=3.5;c.strokeStyle='#130e21';c.fillStyle=light;
       const y=-19-(f.still?0:10*q), label='−'+Math.round(f.amount);
       c.strokeText(label,0,y);c.fillText(label,0,y);
     }
   }
   c.restore();
 }
