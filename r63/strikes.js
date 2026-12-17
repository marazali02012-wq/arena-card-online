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
         if(ranged){
           line(c,[[-33,0],[3,0]],'#442625',5);
           line(c,[[-33,0],[3,0]],'#efc387',2);
           line(c,[[-32,-4],[-25,0],[-32,4]],light,3);
           c.beginPath();c.moveTo(9,0);c.lineTo(-6,-6);
           c.lineTo(-3,0);c.lineTo(-6,6);c.closePath();
           c.fillStyle='#fffbea';c.fill();c.strokeStyle='#594545';c.lineWidth=1.3;c.stroke();
         }else{
           const g=c.createLinearGradient(-39,0,0,0);
           g.addColorStop(0,'transparent');g.addColorStop(1,'#ffc35d');
           line(c,[[-39,0],[0,0]],g,11);
           circle(c,0,0,9,ink);circle(c,0,0,6,'#ffe276');circle(c,2,-1,3,light);
         }
       }else{
         // A narrow glint follows the advancing card instead of a flying crescent.
         c.translate(-d*(.72-.56*flight*flight),0);
         c.rotate(.65-flight*1.2);
         line(c,[[-9,0],[11,0]],'#714626',5);
         line(c,[[-9,0],[11,0]],light,2);
         line(c,[[-4,-4],[-4,4]],ink,2);
       }
     }
   }else{
     if(!f.still){
       c.globalAlpha=(1-q)**3;
       c.rotate(angle);
       c.beginPath();
       for(let i=0;i<12;i++){
         const theta=i*Math.PI/6, r=(i%2?8:24)*(1+.55*q);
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
