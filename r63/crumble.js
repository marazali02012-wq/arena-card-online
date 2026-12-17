 // Draw broken stone on the existing FX canvas, without cloning card DOM.
 function crumble(c,f,p){
   const {x,y,w,h}=f.target;
   const radius=Math.min(w,h)*.43;
   c.save();
   c.translate(x,y);
   c.globalAlpha=.46*(1-p);
   const dust=c.createRadialGradient(0,0,0,0,0,radius*1.25);
   dust.addColorStop(0,'#364255');
   dust.addColorStop(.56,'#717782');
   dust.addColorStop(1,'rgba(79,85,98,0)');
   circle(c,0,0,radius*1.25,dust);
   if(!f.still){
     for(let i=0;i<8;i++){
       const angle=i*Math.PI/4+f.seed*.71;
       const distance=radius*(.56+.43*p);
       const size=radius*(i%2?.19:.28)*(1-p);
       c.save();
       c.translate(distance*Math.cos(angle),distance*Math.sin(angle)+radius*.32*p*p);
       c.rotate(angle+i*1.7+p*(i%2?-1:1));
       c.globalAlpha=Math.max(0,1-p*p);
       c.beginPath();c.moveTo(-size,-size*.4);c.lineTo(size*.45,-size);
       c.lineTo(size,size*.52);c.lineTo(-size*.7,size);c.closePath();
       const stone=c.createLinearGradient(0,-size,0,size);
       stone.addColorStop(0,'#dce2ed');stone.addColorStop(.42,'#8991a1');
       stone.addColorStop(1,'#393645');c.fillStyle=stone;c.fill();
       c.beginPath();c.moveTo(-size,-size*.4);c.lineTo(size*.25,0);
       c.lineTo(-size*.7,size);c.fillStyle='#515666';c.fill();
       c.strokeStyle='#383c46';c.lineWidth=1;c.stroke();
       line(c,[[-size,-size*.4],[size*.45,-size],[size,size*.52]],'#d3d7dc',1.5);
       c.restore();
     }
   }
   c.restore();
 }
