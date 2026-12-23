const {chromium}=require('playwright-core');const assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({channel:'chrome'});
const base='http://localhost:3100/';
try{
const p=await b.newPage({reducedMotion:'reduce'});
const issues=[];
p.on('pageerror',err=>issues.push(err.message));p.on('console',m=>{if(['warning','error'].includes(m.type()))issues.push(m.text().slice(0,200))});
p.setDefaultTimeout(5000);
const otp=await b.newPage();
await otp.goto(base+'verify-email',{waitUntil:'networkidle'});
const resend=otp.getByRole('button',{name:/Resend code/});
assert(await resend.isDisabled());
for(const route of ['','login','signup','forgot-password','reset-password','verify-email','onboarding/role','onboarding/company','onboarding/preferences','onboarding/review','onboarding/complete']){
await p.goto(base+route,{waitUntil:'networkidle'});
if(route)assert.match(await p.locator('meta[name=robots]').getAttribute('content'),/noindex/);
for(const width of [320,375,425,768,1024,1366,1440,1920]){
await p.setViewportSize({width,height:860});
await p.waitForTimeout(75);
const scroll=await p.evaluate(()=>document.documentElement.scrollWidth);
if(scroll!==width)issues.push([route,width,scroll]);
if(width===320||width===1024)await p.screenshot({path:'.verification/w'+width+'-'+(route.replace('/','-')||'home')+'.png',fullPage:true});
}
await p.setViewportSize({width:320,height:780});
await p.getByRole('button',{name:'Toggle light and dark theme'}).click();
await p.locator('html.dark').waitFor();
if(route==='onboarding/company'||route==='onboarding/preferences'){
const input=p.locator(route.endsWith('company')?'#country':'#imports');
await input.fill('Ind');await p.getByRole('option',{name:'India',exact:true}).waitFor();
const box=await p.getByRole('listbox').boundingBox();assert(box.x>=0&&box.x+box.width<=321);
console.log(await input.getAttribute('aria-activedescendant'),(await p.getByRole('option').allTextContents()).slice(0,5));await input.press('Enter');console.log(await input.inputValue());
if(route.endsWith('company'))await p.getByText('GSTIN (optional)').waitFor();
else await p.getByRole('button',{name:/Remove India/}).waitFor();
}
if(route==='login'||route==='signup'||route==='onboarding/company'||route==='onboarding/role')await p.locator('main button[type=submit]').first().click();
if(route==='verify-email'){await p.locator('#code').pressSequentially('123456');assert.equal(await p.locator('#code').inputValue(),'123456')}
await p.screenshot({path:'.verification/dark-'+(route.replace('/','-')||'home')+'.png',fullPage:true});
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),320);
await p.getByRole('button',{name:'Toggle light and dark theme'}).click();
console.log(route||'home','8 viewport widths, theme checks done');
}
console.log('issues',issues);assert.deepEqual(issues,[]);
await otp.bringToFront();await resend.click({timeout:70000});await otp.getByText(/Demo code refreshed/).waitFor();assert(await resend.isDisabled());console.log('60s OTP resend complete');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
