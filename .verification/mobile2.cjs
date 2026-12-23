const {chromium}=require("playwright-core");
const assert=require("node:assert/strict");
(async()=>{
const b=await chromium.launch({channel:'chrome'});
const origin='http://localhost:'+(process.argv[2]||3100);
const p=await b.newPage({viewport:{width:375,height:812},reducedMotion:'reduce',permissions:['clipboard-read','clipboard-write']});
p.setDefaultTimeout(5000);
const issues=[];
p.on('pageerror',e=>issues.push('error '+e.message.slice(0,160)));
p.on('console',m=>{if(['error','warning'].includes(m.type()))issues.push(m.text().slice(0,260))});
p.on('request',r=>{if(!r.url().startsWith(origin)||r.method()!=='GET'||r.url().includes('example.test')||r.url().includes('123456'))issues.push('Unexpected request: '+r.method()+' '+new URL(r.url()).pathname.slice(0,30))});
const btn=name=>p.getByRole('button',{name,exact:true});
const link=name=>p.getByRole('link',{name,exact:true});
const check=name=>p.getByRole('checkbox',{name,exact:true});
const txt=s=>p.getByText(s).first().waitFor();
const wait=async route=>{await p.waitForURL(origin+route);await p.locator('h1').waitFor();await p.waitForTimeout(180)};
const go=async route=>{await p.goto(origin+route,{waitUntil:"networkidle"})};
const fill=async fields=>{for(const [name,value] of Object.entries(fields))await p.locator('#'+name).fill(value)};
const choose=async fields=>{for(const [name,value] of Object.entries(fields))await p.locator('#'+name).selectOption(value)};
const snap=async name=>{for(const width of [320,375,425,768,1024,1366,1440,1920]){await p.setViewportSize({width,height:812});assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)};await p.setViewportSize({width:375,height:812});await p.screenshot({path:'.verification/mobile2-'+name+'.png',fullPage:true})};
const search=async(id,name)=>{const el=p.locator('#'+id);await el.fill(name);await p.getByRole('option',{name,exact:true}).click();if(await el.getAttribute('aria-expanded')==='true')await el.press('Escape')};
const secret='A synthetic demo phrase only';
const email='user@example.test';
async function privacy(){
const state=await p.evaluate(()=>JSON.stringify([localStorage,sessionStorage,document.cookie]));
for(const token of ['GSTTEST',secret,email,'123456','Fictional Logistics'])assert(!state.includes(token));
}
try{
await go('/');
await btn('Open navigation').click();await link('Login').click(); await wait('/login');
await fill({email:'bad',password:''});await btn('Sign in').click();await txt("Enter a valid email");await txt("Enter your password.");
await fill({email,password:secret});await btn('Show password').click();assert.equal(await p.locator('#password').getAttribute('type'),'text');
await btn('Hide password').click();await check('Remember me').check();await p.locator('#password').press('Enter');await txt(/Sign-in integration/);await privacy();
console.log('login and keyboard passed');
await link('Forgot password?').click();await wait('/forgot-password');
await fill({email});await btn('Send reset link').click();await txt(/If an account exists/);await btn('Resend reset link').click();await txt(/Resend preview/);
await link('Open reset preview').click();await wait('/reset-password');
for(const value of ['Expired link','Invalid link','Valid link']){await choose({scenario:value});if(value!=='Valid link')await link('Request a new link').waitFor()}
await fill({password:secret,confirm:secret});await btn('Reset password').click();await txt(/Reset preview complete/);await privacy();
console.log('recovery, reset passed');
await go('/');await btn('Open navigation').click();await p.getByRole('navigation',{name:'Mobile'}).getByText('Sign Up').click();await wait('/signup');
await go('/');await btn('Open navigation').click();await link('Get Started').click();await wait('/signup');
await fill({firstName:"Test",lastName:"李",email,password:"short",confirm:"wrong"});
await btn('Create account').click();await txt(/at least 15 characters/);await txt(/Passwords do not match/);await txt(/Accept the demo terms/);
await fill({password:secret,confirm:secret});await txt("Strong");await p.locator('input[name=terms]').check();
await btn('Create account').click();await link('Continue to verification').click();await wait('/verify-email');
console.log('signup passed');
let counter=p.getByRole('button',{name:/Resend code/});assert(await counter.isDisabled());let previous=await counter.innerText();await p.waitForTimeout(1200);assert.notEqual(previous,await counter.innerText());
await fill({code:'000000'});await btn('Verify email').click();await txt(/has expired/);
await fill({code:'654321'});await btn('Verify email').click();await txt(/Incorrect demo/);
await p.locator('#code').fill('');await p.locator('#code').pressSequentially('12');await p.keyboard.press('Backspace');assert.equal(await p.locator('#code').inputValue(),'1');
await p.locator('#code').fill('');await p.locator('#code').focus();await p.locator('#code').evaluate(el=>{const data=new DataTransfer();data.setData('text/plain','123 456');el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:data,bubbles:true,cancelable:true}))});
assert.equal(await p.locator('#code').inputValue(),'123456');await privacy();await btn('Verify email').click();await wait('/onboarding/role');
console.log('OTP countdown, paste, backspace, invalid, expired passed');
await btn('Continue').click();await txt(/Choose at least/);
await check('Importer').focus();await p.keyboard.press('Space');await check('Exporter').press('Space');await snap('role');await btn('Continue').click();await wait('/onboarding/company');
await btn('Continue').click();await txt(/This field is required/);
await fill({legalName:'Fictional Logistics',state:'Test State',city:'Demo City',postalCode:'000000',address1:'Example Road 00',businessEmail:email,phone:'0000000000'});
await choose({businessType:"Partnership",industry:"Logistics"});
await search('country','Japan');await txt('Tax identification number (optional)');await search('country','India');await txt('GSTIN (optional)');await fill({taxId:'GSTTEST'});assert.equal(await p.locator('#callingCode').inputValue(),'+91');
await snap('company');await link('Back').click();await wait('/onboarding/role');assert(await check('Importer').isChecked());await btn('Continue').click();await wait('/onboarding/company');assert.equal(await p.locator('#legalName').inputValue(),'Fictional Logistics');
await btn('Continue').click();await wait('/onboarding/preferences');
console.log('roles/company, international switching and Back passed');
await choose({activity:'Both',currency:'INR',timeZone:'Asia/Kolkata',shipments:'11–50'});
await search('imports','Japan');await search('imports','France');await search('exports','Germany');await btn('Remove France from Import countries (optional)').click();await check('Payment reminders').check();
await snap('preferences');await btn('Review information').click();await wait('/onboarding/review');
await txt('Fictional Logistics');await txt('Japan');await txt('Germany');await txt(email);await txt('Payment reminders');assert(!(await p.locator('main').innerText()).includes(secret));await privacy();
await btn('Edit User information').click();await fill({firstName:'Revised'});await btn('Save changes').click();await txt('Revised');
await link('Edit Business location').click();await p.locator('#city').waitFor();await fill({city:'Updated City'});await btn('Save and review').click();await wait('/onboarding/review');await txt('Updated City');
await link('Edit Trade preferences').click();await choose({currency:'USD'});await btn('Save and review').click();await wait('/onboarding/review');await txt('USD');
await link('Edit Business roles').click();await check('Buyer').press('Space');await btn('Save and review').click();await wait('/onboarding/review');await txt('Buyer');await snap('review');
console.log('preferences and review edits passed');
await btn('Complete setup').click();await wait('/onboarding/complete');await txt('Fictional Logistics');await txt('Importer, Exporter');await privacy();await snap('complete');
await p.getByRole('main').getByRole('link',{name:'Restart demo'}).click();await wait('/signup');assert.equal(await p.locator('#firstName').inputValue(),'');
await go('/onboarding/review');await txt('Your setup is incomplete');
console.log('completion and restart passed');
assert.deepEqual(issues,[]);
} catch(e){console.error(p.url(),e.message,issues);await snap('failure');process.exitCode=1}finally{await b.close()}
})()
