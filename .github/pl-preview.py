from playwright.sync_api import sync_playwright,expect
from pathlib import Path
import subprocess,time,sys
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for version,root,port in [('before',sys.argv[1],4391),('after','.',4392)]:
        server=subprocess.Popen(['python3','-m','http.server',str(port),'--bind','127.0.0.1'],cwd=root,stderr=subprocess.DEVNULL)
        url='http://127.0.0.1:'+str(port)
        try:
            time.sleep(.6)
            for lang in ['en','bn','es','zh-CN']:
                for w,h in [(390,844),(320,720),(1440,900)]:
                    p=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce')
                    p.set_default_timeout(4500)
                    p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url+'/') else r.abort())
                    p.goto(url+'/?lang='+lang)
                    expect(p.locator('html')).to_have_attribute('lang',lang)
                    p.evaluate("async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))}")
                    p.screenshot(path=f'comparison/{lang}-{w}-{version}.jpg',quality=89,full_page=True,animations='disabled')
                    if version=='after':
                        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(lang,w)
                        assert p.locator('h1').inner_text().strip()
                        assert p.locator('.notify-consent a').count()==1
                        if w==390:
                            field=p.locator('#pl-email')
                            button=p.locator('#notify-form button')
                            field.fill('fake@example.invalid')
                            p.route('**/api/lead',lambda r:r.fulfill(status=503,body='{}'))
                            button.click()
                            expect(p.locator('#notify-status')).not_to_be_empty()
                            expect(field).to_have_value('fake@example.invalid')
                            p.route('**/api/lead',lambda r:r.fulfill(status=200,body='{}'))
                            button.click()
                            expect(field).to_have_value('')
                            expect(p.locator('#notify-status')).not_to_be_empty()
                            p.select_option('#language','en')
                            expect(p.locator('h1')).to_contain_text('Bubble tea')
                    p.context.close()
                    print(version,lang,w,'passed',flush=True)
        finally:
            server.terminate()
            server.wait()
    b.close()
