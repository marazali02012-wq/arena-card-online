"""Collect local catalog stats for simulation from the verified build."""
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=shutil.which('chromium'))
    page = b.new_page(viewport=dict(width=320,height=568),is_mobile=True,has_touch=True)
    page.goto((Path(__file__).resolve().parents[1]/'index.html').as_uri())
    rows=page.evaluate("""()=>ArenaKart328.menu().collection.map(c=>{const id=c.t,d=ArenaKart328.details(id),r=AKIcons.role(id);return {id,name:c.name,atk:Math.max(1,d.atk),hp:Math.max(1,d.hp),cost:Math.max(0,Number(c.cost)||0),role:/magic|mage|heal|support/.test(r)?'magic':/ranged|arch|gun/.test(r)?'range':'melee'}})""")
    assert len(rows)==59
    Path(__file__).with_name('cards.json').write_text(json.dumps(rows))
    b.close()
