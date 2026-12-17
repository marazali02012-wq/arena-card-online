  if(r.enter){
    const p=clamp((now-r.enter.at)/r.enter.life,0,1);
    scale*=1+.065*(1-ease(p));
  }
