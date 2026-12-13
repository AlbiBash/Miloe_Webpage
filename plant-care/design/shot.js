const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:930},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/screens.html');
for(const [id,n] of [['A','home-a-cards'],['B','home-b-dashboard'],['C','home-c-dark-grid']]){await p.locator('#'+id).screenshot({path:__dirname+'/'+n+'.png'});}
await b.close()})();
