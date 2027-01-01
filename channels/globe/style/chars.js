const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+__dirname+'/chars.html');
for(const k of[0,1,2]){await p.evaluate(k=>render(k),k);await (await p.$('#c')).screenshot({path:__dirname+'/char'+k+'.png'})}await b.close()})();
