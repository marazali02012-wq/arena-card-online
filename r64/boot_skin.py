"""Use the Arena Kart home as the boot gate; remove the legacy splash art."""
import re

CSS = """<style id="af309-boot-css">
#af309-boot{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;
  background:radial-gradient(ellipse at 50% 40%,#354459,#172334 58%,#0d1420);
  color:#eee2cb;text-align:center;font:600 14px system-ui,sans-serif}
#af309-boot[hidden]{display:none}
#af309-boot>div{box-sizing:border-box;width:min(350px,88vw);padding:26px 18px;border:1px solid #a18152;border-radius:16px;background:#182131;box-shadow:0 14px 42px #070b1480}
#af309-boot strong{display:block;font-size:clamp(19px,5vw,29px);letter-spacing:.10em;color:#ffe3a5}
#af309-boot p{margin:10px 0 16px}
#af309-boot progress{display:block;width:100%;height:7px;accent-color:#e7b76a}
#af309-boot button{padding:10px 16px;min-height:44px;border:1px solid #e7b76a;border-radius:8px;background:#293b4e;color:#fff1d8;font:inherit}
#af309-boot button[hidden],#af309-boot progress[hidden]{display:none}
</style>"""

MARKUP = """<section id="af309-boot" aria-label="Arena Kart yükleniyor">
 <div><strong>328 ARENA KART</strong><p role="status" aria-live="polite">Kartlar hazırlanıyor…</p><progress aria-label="Oyun yükleme durumu"></progress><button type="button" hidden>Yeniden dene</button></div>
</section>
<script>
(()=>{
 const boot=document.getElementById('af309-boot');
 const retry=boot.querySelector('button');
 retry.onclick=()=>location.reload();
 window.addEventListener('ak64-home-ready',()=>{
   boot.hidden=true;
   window.afp309BootReady=true;
 },{once:true});
 window.addEventListener('load',()=>setTimeout(()=>{
   if(boot.hidden)return;
   boot.querySelector('p').textContent='Arena Kart açılamadı.';
   boot.querySelector('progress').hidden=true;
   retry.hidden=false;
 },0),{once:true});
})();
</script>"""

def skin(data):
    def once(old,new):
        nonlocal data
        old,new=old.encode(),new.encode()
        if data.count(old)!=1:
            raise ValueError(f'Expected a unique Arena Kart boot anchor: {old!r}')
        data=data.replace(old,new,1)

    artwork,=re.finditer(rb'<style id="af309-boot-css">.*?</style>',data,re.S)
    assert b'url(data:image/webp;base64,' in artwork[0] and len(artwork[0])==154671
    data=data[:artwork.start()]+CSS.encode()+data[artwork.end():]
    node,=re.finditer(rb'<section id="af309-boot" role="status" aria-live="polite">.*?</script>',data,re.S)
    assert b'ARENA FORGE PRO' in node[0] and b'AFPModeNetworkV1' in node[0]
    data=data[:node.start()]+MARKUP.encode()+data[node.end():]
    once('<meta content="Arena Forge Pro v3.55.00 JS Cleanup" name="application-name"/>',
         '<meta content="328 Arena Kart" name="application-name"/>')
    once("var mode='form',de=document.documentElement;", "var mode='form',de=document.documentElement; window.__AFQ_ENTRY_OFF=true;")
    once("ready=true;render();}window.addEventListener('load',init);setTimeout(init,0);",
         "ready=true;render();if(root.querySelector('[data-action=battle]'))window.dispatchEvent(new Event('ak64-home-ready'));}window.addEventListener('load',init);setTimeout(init,0);")
    once("Orijinal V328 sandık süresi ve ödül kontrolü kullanılır.", "Hazır sandığı açmak için yuvaya dokun.")
    once("Mevcut V328 ilerlemesi", "Yerel kupa ilerlemen")
    return data
