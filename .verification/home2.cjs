const { chromium } = require("playwright-core");
const assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({channel:"chrome",headless:true});
 try{
 const page=await browser.newPage({reducedMotion:"reduce",colorScheme:"light"});
 const issues=[];
 page.on("console",m=>{if(["error","warning"].includes(m.type()))issues.push(m.text())});
 page.on("pageerror",e=>issues.push(String(e)));
 page.setDefaultTimeout(4000);
 const base="http://localhost:"+(process.argv[2]||3100);
 await page.goto(base,{waitUntil:"networkidle"});
 for(const width of [1440,320,375,425,768,1024,1366,1920]){
 await page.setViewportSize({width,height:950});
 await page.waitForTimeout(120);
 const layout=await page.evaluate(()=>({width:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('main *,header *')].filter(el=>el instanceof HTMLElement && el.clientWidth>1&&el.scrollWidth>el.clientWidth+2).map(el=>el.tagName+' '+el.className).slice(0,4)}));
 console.log(width,layout);assert.equal(layout.width,width);
 await page.screenshot({path:'.verification/home2-'+width+'.png'});
 }
 const button=name=>page.getByRole("button",{name});
 await page.keyboard.press("Tab");
 assert.equal(await page.evaluate(()=>document.activeElement.innerText),"Skip to content");
 await button("Toggle light").click();
 await page.locator("html.dark").waitFor();
 await page.reload({waitUntil:'networkidle'});
 await page.locator("html.dark").waitFor();
 await page.setViewportSize({width:1366,height:960});
 await page.screenshot({path:'.verification/home2-dark.png'});
 await button("Toggle light").click();
 await page.locator("html.light").waitFor();
 await button("Next shipment").click();await page.locator('#preview').getByText(/TF-2846/).first().waitFor();
 await button("Previous shipment").click();
 await button("View Platform Preview").focus();await page.keyboard.press("Enter");
 await page.locator("dialog[open]").waitFor();
 await page.keyboard.press("Escape");await page.locator("dialog[open]").waitFor({state:"hidden"});
 assert.equal(await page.evaluate(()=>document.activeElement.innerText),'View Platform Preview');
 for(const link of await page.locator("header a,main a,footer a").all()){
 const href=await link.getAttribute('href'); if(!href.startsWith('#') || !(await link.isVisible())) continue;
 await link.click(); assert.equal(new URL(page.url()).hash,href); assert.equal(await page.locator(href).count(),1);
 }
 await page.setViewportSize({width:320,height:720});
 await page.goto(base,{waitUntil:'networkidle'});
 await button("Open navigation").click();
 await page.getByRole('navigation',{name:'Mobile'}).getByText('How it works').click();
 await page.waitForTimeout(350);
 console.log("mobile target",await page.locator("#how-it-works").boundingBox());
 assert.equal(new URL(page.url()).hash,"#how-it-works");
 await button("Open navigation").click();await page.keyboard.press('Escape');
 await page.getByRole('dialog').waitFor({state:'hidden'});
 await button("View Platform Preview").click();await button('Close preview').click();
 for (const path of ['/robots.txt','/sitemap.xml','/brand.svg','/continents.svg']) assert.equal((await page.request.get(base+path)).status(),200);
 console.log('Navigation, theme, keyboard, dialogs, sheet, shipment controls and assets checked.',issues);
 assert.equal(issues.length,0);
 } finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
