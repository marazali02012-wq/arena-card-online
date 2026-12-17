  if(r.attack){
    const a=r.attack, ms=now-a.at;
    // Keep the forward stroke aligned with R63's existing impact callback.
    const wind=clamp(ms/72,0,1), strike=clamp((ms-72)/72,0,1);
    const recover=1-ease(clamp((ms-144)/(a.life-144),0,1));
    const melee=a.power>.1;
    const reach=melee ? (.32*strike*strike-.035*wind)*recover : -.045*envelope(ms/a.life,.28);
    x+=a.dx*q*reach;
    y+=a.dy*q*reach;
    rot+=(melee?7*(wind-strike)-2*strike:2*a.dx)*recover;
    scale+=.045*wind*recover;
  }
