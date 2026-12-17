// Retain support for original builds that have no equipment module.
module.exports=html=>{
  const start=html.indexOf('const AKGear=');
  return start<0?'':html.slice(start,html.indexOf('const AKFX=(()=>',start));
};
