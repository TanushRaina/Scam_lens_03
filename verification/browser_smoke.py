"""Browser DOM smoke test using in-memory assets. No network navigation.
The managed browser blocks all URLs, so production module loading and SW caching
are not exercised by this fixture. The worker uses actual compiled engine code.
Requires Python Playwright and Chromium plus a TypeScript compiler on PATH.
"""
from pathlib import Path
import re, json, subprocess, tempfile, shutil, os
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
LOADER='''const modules=new Map(); function define(name,deps,factory){modules.set(name,{deps,factory,exports:{},loaded:false});} function load(name){const m=modules.get(name);if(!m)throw Error('Missing '+name);if(m.loaded)return m.exports;m.loaded=true;const req=n=>load(n);m.factory(...m.deps.map(n=>n==='require'?req:n==='exports'?m.exports:load(n)));return m.exports;}'''
with tempfile.TemporaryDirectory() as tmp:
    output=Path(tmp)/'fixture.js'
    compiler=ROOT/'node_modules'/'typescript'/'bin'/'tsc'
    command=['node',str(compiler)] if compiler.exists() else ['tsc']
    subprocess.run(command+['--target','ES2020','--module','amd','--moduleResolution','node','--lib','ES2020,DOM','--strict','--skipLibCheck','--typeRoots',tmp,'--outFile',str(output),'src/engine/investigation.ts','src/engine/report.ts','src/data/samples.ts','src/data/dataset.ts','src/engine/evaluation.ts','web/worker.ts'],cwd=ROOT,check=True)
    bundle=LOADER+'\n'+output.read_text()
    app=(ROOT/'dist/app.js').read_text()
    app=re.sub(r"import \{ ([^}]+) \} from '\./(src/[^']+)\.js';",r"const { \1 }=load('\2');",app)
    app=app.replace("import('./src/data/dataset.js')","Promise.resolve(load('src/data/dataset'))").replace("import('./src/engine/analyze.js')","Promise.resolve(load('src/engine/analyze'))")
    app=app.replace("new Worker('./web/worker.js',{type:'module'})","new Worker(URL.createObjectURL(new Blob([workerSource],{type:'text/javascript'})))")
    html=(ROOT/'dist/index.html').read_text()
    html=re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]+>','',html)
    html=re.sub(r'<link[^>]+>','',html).replace('<script type="module" src="./app.js"></script>','')
    html=html.replace('src="./icon.svg"','src="data:image/svg+xml,'+__import__('urllib.parse').parse.quote((ROOT/'web/icon.svg').read_text())+'"')
    html=html.replace('</head>','<style>'+(ROOT/'dist/styles.css').read_text()+'</style></head>')
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'),headless=True,args=['--no-sandbox'])
        page=browser.new_page(viewport={'width':1440,'height':900})
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html)
        page.add_script_tag(content=bundle+'\nconst workerSource='+json.dumps(bundle+'\nload("web/worker");')+';\n'+app)
        page.fill('#input','Your account will be blocked. Share your OTP immediately.')
        page.click('#analyze');page.wait_for_selector('.risk',timeout=12000)
        assert 'Critical risk indicators' in page.locator('.risk').inner_text()
        assert page.locator('mark').count()>0
        assert page.get_by_text('Local intelligence · experimental').count()==1
        assert page.locator('.graph-node').count()>0
        page.locator('.graph-node').first.click()
        assert 'contains indicator' in page.locator('.graph-map + .evidence').inner_text()
        page.get_by_role('textbox',name='Second message').fill('Your account will be blocked. Share your OTP immediately.')
        page.get_by_role('button',name='Compare fingerprints').click()
        assert '100% feature similarity' in page.locator('#output').inner_text()
        page.get_by_role('button',name='Save report').click()
        assert 'memory only' in page.get_by_text('Kept in memory only',exact=False).inner_text()
        page.locator('summary',has_text='Preview exact JSON').click()
        report=page.locator('details',has_text='Preview exact JSON').locator('pre').inner_text()
        assert 'Share your OTP' not in report and json.loads(report)['score']>=80
        page.evaluate('window.scrollTo(0,0)');page.screenshot(path=str(ROOT/'verification'/'desktop.png'),full_page=False)
        page.fill('#input','A new message');assert page.locator('.risk').count()==0
        page.click('[data-mode="conversation"]');page.fill('#input','Hello there\nShare your OTP immediately');page.click('#analyze');page.wait_for_selector('.timeline')
        assert page.locator('.timeline button').count()==2
        page.locator('.timeline button').nth(1).click();assert 'Share your OTP' in page.locator('.timeline + .evidence').inner_text()
        page.click('[data-mode="email"]');page.fill('#input','From: a@example.org\nReply-To: b@example.net\n\nHello.');page.click('#analyze');page.wait_for_selector('.risk');assert page.get_by_text('Sender / reply domain difference').count()==1
        page.click('[data-mode="qr"]');assert 'not supported' in page.locator('#qr-status').inner_text()
        page.fill('#input','https://example.com');page.click('#analyze');page.wait_for_selector('.risk');assert page.locator('a[href="https://example.com"]').count()==0
        page.fill('#input','<img src=x onerror=alert(1)>');page.click('#analyze');page.wait_for_selector('.risk');assert page.locator('#output img').count()==0
        page.click('#theme');assert page.locator('html').get_attribute('data-theme')=='light'
        # Same-document navigation is tested without contacting any host.
        page.evaluate("location.hash='history'");page.wait_for_selector('#page-history:not([hidden])');assert '1 reports' in page.locator('#history-count').inner_text()
        page.select_option('#filter','low');assert 'No matching' in page.locator('#history-list').inner_text();page.select_option('#filter','all')
        page.evaluate("location.hash='lab'");page.wait_for_selector('#page-lab:not([hidden])');page.click('#benchmark');page.wait_for_selector('#bench-result .metric');assert '100.0%' in page.locator('#bench-result').inner_text()
        page.click('#challenge');assert page.locator('.challenge-row').count()==3
        page.evaluate("location.hash='analyze'");page.wait_for_selector('#page-analyze:not([hidden])');page.set_viewport_size({'width':390,'height':844});page.click('#clear');page.screenshot(path=str(ROOT/'verification'/'mobile.png'),full_page=True)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        assert not errors,errors
        browser.close()
print('PASS: isolated Chromium DOM + actual worker: analysis, highlight, report privacy, stale reset, conversation, email, QR unsupported branch, safe text, theme, history/filter, benchmark, local ML, evidence map, fingerprint comparison, challenge metrics, mobile width. Production HTTP/SW/clipboard/download not tested.')
