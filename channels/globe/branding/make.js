const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+__dirname+'/make.html');
for(const k of['logo','banner']){await p.evaluate(k=>render(k),k);const el=await p.$('#c');await el.screenshot({path:__dirname+'/'+k+'.png'})}await b.close()})();
