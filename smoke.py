from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
    engine = sys.argv[1] if len(sys.argv)>1 else 'chromium'
    opts = {'executable_path':'/tmp/chromium'} if engine=='chromium' and Path('/tmp/chromium').exists() else {}
    browser = getattr(p,engine).launch(**opts)
    for width in (320,390,768,1280):
        page=browser.new_page(viewport={'width':width,'height':850})
        page.goto(Path('index.html').resolve().as_uri())
        page.set_default_timeout(3000)
        for keys,expected in [('0.1+0.2=','0.3'),('9/0=','Cannot divide by zero'),('7','7'),('Escape','0'),('12','12'),('Backspace','1'),('..5+3=','4.5'),('4','4'),('+3*4=','16'),('Escape','0')]:
            if keys in ('Escape','Backspace'): page.keyboard.press(keys)
            else: page.keyboard.type(keys)
            assert page.locator('output').inner_text()==expected,keys
        for k in ['8','÷','2','=']: page.get_by_text(k,exact=True).first.click()
        assert page.locator('output').inner_text()=='4'
        page.keyboard.press('Escape')
        page.keyboard.type('9'*64)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.keyboard.press('Escape')
        print(engine,width,'OK',flush=True)
        page.close()
    browser.close()
