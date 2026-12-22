import { chromium, webkit } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { auditGuidedDemo } from "./guided-demo-journey.mjs";

const base=process.env.TEST_BASE_URL||"http://127.0.0.1:3000";
const routes=["/","/industries","/industries/tourism-travel","/services","/services/website-development","/services/guided-enquiries","/engineering-assurance","/services/crm-workflows","/services/custom-systems","/products","/products/logistics-fulfilment","/products/logistics-fulfilment/request-access","/our-work","/case-studies","/about","/contact","/privacy","/case-studies/unravel-viti","/case-studies/dfc","/case-studies/jad","/case-studies/tala-leka","/case-studies/macquarie"];
const failures=[]; let scanned=0;
const diagnostics=[];
const navigation=[];
const origin=new URL(base).origin;
function monitor(page){
 const pending=new Set(),requestFailures=[],pageErrors=[],httpFailures=[];
 let changed=Date.now();
 const relevant=r=>r.url().startsWith(origin+"/")&&(["stylesheet","script","fetch","xhr","document"].includes(r.resourceType()));
 const info=r=>({url:r.url(),type:r.resourceType(),prefetch:r.headers()["next-router-prefetch"]||r.headers()["purpose"]||null});
 page.on("request",r=>{if(relevant(r)){pending.add(r);changed=Date.now();}});
 page.on("requestfinished",r=>{if(pending.delete(r))changed=Date.now();});
 page.on("requestfailed",r=>{if(relevant(r)){pending.delete(r);changed=Date.now();requestFailures.push({...info(r),error:r.failure()?.errorText});}});
 page.on("response",r=>{if(relevant(r.request())&&r.status()>=400)httpFailures.push({...info(r.request()),status:r.status()});});
 page.on("pageerror",e=>pageErrors.push(String(e)));
 return {requestFailures,pageErrors,httpFailures,async settle(){
  const deadline=Date.now()+12000;
  while(Date.now()<deadline){if(pending.size===0&&Date.now()-changed>=600)return [];await new Promise(resolve=>setTimeout(resolve,100));}
  return [...pending].map(info);
 }};
}
await mkdir("visual-audit-evidence",{recursive:true});
function record(browser,width,path,check,details){failures.push({browser,width,path,check,details});}
for(const [name,engine,widths] of [["chromium",chromium,[320,375,390,430,768,1024,1280,1440]],["webkit",webkit,[390,1440]]]){
 const browser=await engine.launch({headless:true});
 try {
 for(const width of widths){
  for(const path of routes){
   const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce",ignoreHTTPSErrors:base.startsWith("https://127.0.0.1:") });
   const page=await context.newPage();
   const tracker=monitor(page);
   const {requestFailures,pageErrors,httpFailures}=tracker;
   const before=failures.length;
   try {
    const response=await page.goto(base+path,{waitUntil:"load",timeout:30000});
    assert.equal(response.status(),200);
    await page.locator("main h1").waitFor();
    await page.evaluate(()=>document.fonts.ready);
    const layout=await page.evaluate(()=>{
     const root=document.documentElement;
     const issues=[];
     const cssApplied=getComputedStyle(root).getPropertyValue("--max").trim()==="1200px";
     if(!cssApplied)issues.push({type:"stylesheet-not-applied",stylesheets:[...document.querySelectorAll('link[rel="stylesheet"]')].map(l=>({href:l.href,loaded:!!l.sheet}))});
     if(root.scrollWidth>root.clientWidth+2)issues.push({type:"page-overflow",width:root.scrollWidth,viewport:root.clientWidth,offenders:[...document.querySelectorAll("body *")].map(el=>({tag:el.tagName,cls:typeof el.className==="string"?el.className:"",right:Math.round(el.getBoundingClientRect().right),width:Math.round(el.getBoundingClientRect().width)})).filter(r=>r.right>root.clientWidth+2&&r.width>0).sort((a,b)=>b.right-a.right).slice(0,8)});
     for(const el of document.querySelectorAll(".comparison-pricing,.service-footer")){
      const children=[...el.children].filter(c=>c.getClientRects().length);
      for(let i=1;i<children.length;i++){
       const a=children[i-1].getBoundingClientRect(),b=children[i].getBoundingClientRect();
       if(a.bottom>b.top+1)issues.push({type:"pricing-overlap",first:children[i-1].textContent,second:children[i].textContent});
      }
     }
     for(const el of document.querySelectorAll("main h1,main h2,main h3,main p,main button,main .text-link")){
      const r=el.getBoundingClientRect(),style=getComputedStyle(el);
      if(!r.width||!r.height||style.visibility==="hidden"||el.closest('[aria-hidden="true"]'))continue;
      if(el.scrollWidth>el.clientWidth+3 && ["hidden","clip"].includes(style.overflowX))issues.push({type:"clipped-content",text:el.textContent.trim().slice(0,90)});
     }
     return issues;
    });
    for(const issue of layout)record(name,width,path,"layout",issue);
    if(name==="chromium" && [390,1440].includes(width)){
     const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
     for(const violation of result.violations)record(name,width,path,"accessibility",{id:violation.id,impact:violation.impact,nodes:violation.nodes.map(n=>({target:n.target,summary:n.failureSummary})).slice(0,12)});
    }
    // Test interactive controls by actual keyboard activation; never submit the contact form.
    for(const group of await page.locator('main [role="group"]').all()){
     const buttons=group.locator('button[aria-pressed]');
     if(await buttons.count()<2)continue;
     const last=buttons.last();
     await last.focus(); await page.keyboard.press("Enter");
     try { await last.and(page.locator('button[aria-pressed="true"]')).waitFor({state:"attached",timeout:3000}); } catch { record(name,width,path,"keyboard",{message:"Selection did not update",group:await group.getAttribute("aria-label"),requestFailures,pageErrors}); }
     const count=await group.locator('button[aria-pressed="true"]').count();
     if(count!==1)record(name,width,path,"selection",count);
    }
    if(path==="/services/guided-enquiries"){
      const scan=name==="chromium"&&[390,1440].includes(width)?async stage=>{
       const result=await new AxeBuilder({page}).include('[data-testid="guided-demo"]').withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
       for(const violation of result.violations)record(name,width,path,"accessibility",{stage,id:violation.id,nodes:violation.nodes.map(n=>n.target).slice(0,12)});
      }:undefined;
      await auditGuidedDemo(page,{scan});
    }
    const ranges=page.locator('main input[type="range"]');
    if(await ranges.count()){
     const range=ranges.first(); const old=await range.inputValue();await range.focus();await page.keyboard.press("ArrowRight");
     if(await range.inputValue()===old)record(name,width,path,"range","Arrow key did not change value");
    }
    const pending=await tracker.settle();
    if(requestFailures.length||pageErrors.length||httpFailures.length||pending.length){
     const details={requestFailures,pageErrors,httpFailures,pending};
     diagnostics.push({browser:name,width,path,...details});
     record(name,width,path,"asset-or-runtime",details);
    }
    scanned++;
   } catch(e){record(name,width,path,"execution",String(e));}
   if(failures.length>before)await page.screenshot({path:`visual-audit-evidence/${name}-${width}-${path.replaceAll("/","_")||"home"}.png`,fullPage:true}).catch(()=>{});
   await context.close();
  }
 }
 // Separate user-driven navigation from independent page-load tests.
 for(const width of [390,1440]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce",ignoreHTTPSErrors:base.startsWith("https://127.0.0.1:")});
  const page=await context.newPage();
  const tracker=monitor(page);
  let completed=0;
  const enquiryPath="/products/logistics-fulfilment/request-access";
  const journey=[["/products","main a[href=\"/products#mairez\"]"],["/services","nav[aria-label=\"Main navigation\"] a[href=\"/services\"]"],["/services/website-development",".comparison-pricing a[href=\"/services/website-development\"]"],["/products","nav[aria-label=\"Main navigation\"] a[href=\"/products\"]"],["/products/logistics-fulfilment","main a[href=\"/products/logistics-fulfilment\"]"],[enquiryPath,"main a[href=\""+enquiryPath+"\"]"],["/contact","nav[aria-label=\"Main navigation\"] a[href=\"/contact\"]"]];
  try{
   await page.goto(base+"/",{waitUntil:"load"});
   for(const [destination,selector] of journey){
    const pendingBefore=await tracker.settle();
    if(pendingBefore.length)record(name,width,page.url(),"navigation-pending",pendingBefore);
    const toggle=page.locator(".menu-toggle");
    if(selector.startsWith("nav")&&await toggle.isVisible())await toggle.click();
    const target=page.locator(selector).first();
    await Promise.all([page.waitForURL(url=>url.pathname===destination,{timeout:15000}),target.click()]);
    await page.locator("main h1").waitFor();
    assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue("--max").trim()),"1200px");
    completed++;
   }
   let submission;
   await page.route("**/api/contact", async route=>{
    submission=route.request().postDataJSON();
    await route.fulfill({json:{ok:true,confirmationSent:true}});
   });
   await page.getByRole("textbox",{name:"Your name"}).fill("Example Product Enquirer");
   await page.getByRole("textbox",{name:"Email address"}).fill("product@example.com");
   const categorySelect=page.locator('select[name="category"]');
   const optionSelect=page.locator('select[name="service"]');
   assert.equal(await optionSelect.count(),0);
   await categorySelect.selectOption("Website Development");
   await optionSelect.waitFor();
   assert.deepEqual(await optionSelect.locator("option").allTextContents(),["Select an option","Yavu — Website foundation","Tubu — Website and CRM","Qaqa — Custom system","Not sure — help me choose"]);
   await optionSelect.selectOption("Yavu — Website foundation");
   await categorySelect.selectOption("Software Services");
   assert.equal(await optionSelect.inputValue(),"");
   assert.deepEqual(await optionSelect.locator("option").allTextContents(),["Select an option","MaiRez — Reservations & CRM","MaiFinance — Quotes, invoices & receipts","MaiRun — Passenger transport","MaiDelivery — Delivery & fulfilment","MaiFleet — Fleet management","Multiple services","Custom software","Not sure — help me choose"]);
   await optionSelect.selectOption("MaiFleet — Fleet management");
   await categorySelect.selectOption("Integrations and Automation");
   assert.equal(await optionSelect.inputValue(),"");
   assert.deepEqual(await optionSelect.locator("option").allTextContents(),["Select an option","Connect systems we already use","Automate a repeated task","Guided enquiry systems","Not sure — help me choose"]);
   await categorySelect.selectOption("Business Technology Consultation");
   assert.deepEqual(await optionSelect.locator("option").allTextContents(),["Select an option","Review how our business works today","Plan a technology project","Not sure — help me choose"]);
   await categorySelect.selectOption("Other Requirements");
   assert.deepEqual(await optionSelect.locator("option").allTextContents(),["Select an option","Existing project or support enquiry","Something else"]);
   await categorySelect.selectOption("Software Services");
   await optionSelect.selectOption("MaiFleet — Fleet management");
   await page.locator('textarea[name="details"]').fill("We would like to discuss our fleet.");
   await page.getByText("This is an expression of interest, not an order.").waitFor();
   await page.getByText("MaiFleet: Planned.").waitFor();
   await page.getByRole("combobox",{name:"Type of business (optional)"}).selectOption("Transport and logistics");
   // The browser holds the form until the visitor agrees.
   await page.getByRole("button",{name:"Send my enquiry"}).click();
   assert.equal(submission,undefined);
   await page.getByRole("checkbox",{name:"I agree that Tokani may use these details"}).check();
   // A form opened before an update is refused. The details stay, with a way to continue.
   const outdated=route=>route.fulfill({status:400,json:{error:"This form has changed.",code:"form_outdated"}});
   await page.route("**/api/contact",outdated);
   await page.getByRole("button",{name:"Send my enquiry"}).click();
   await page.getByText("We have updated this form since you opened it.").waitFor();
   assert.match(await page.getByRole("textbox",{name:"Your details, if you prefer to copy them yourself"}).inputValue(),/We would like to discuss our fleet\./);
   assert.equal(await page.locator('textarea[name="details"]').inputValue(),"We would like to discuss our fleet.");
   assert.equal(await page.getByRole("link",{name:"Open the updated form"}).getAttribute("href"),"/contact");
   if(name==="chromium"){
    const result=await new AxeBuilder({page}).include(".contact-form").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]).analyze();
    for(const violation of result.violations)record(name,width,"/contact","accessibility",{stage:"outdated form",id:violation.id,nodes:violation.nodes.map(n=>n.target).slice(0,12)});
   }
   await page.unroute("**/api/contact",outdated);
   // That one refusal was deliberate. Any other failed request still counts as a finding.
   assert.deepEqual(tracker.httpFailures.splice(0).map(failure=>[new URL(failure.url).pathname,failure.status]),[["/api/contact",400]]);
   await page.getByRole("button",{name:"Send my enquiry"}).click();
   await page.getByText("Vinaka—your enquiry has been sent.",{exact:true}).waitFor();
   assert.equal(submission.enquiryType,undefined);
   assert.equal(submission.category,"Software Services");
   assert.equal(submission.businessType,"Transport and logistics");
   assert.equal(submission.consent,true);
   assert.equal(await categorySelect.inputValue(),"");
   assert.equal(await optionSelect.count(),0);
   assert.equal(submission.service,"MaiFleet — Fleet management");
   completed++;
   await page.goBack(); await page.waitForURL(url=>url.pathname===enquiryPath); await page.locator("main h1").waitFor(); completed++;
   await page.getByRole("textbox",{name:"Your name"}).fill("Example Applicant");
   await page.getByRole("textbox",{name:"Company or organisation name"}).fill("Example Couriers");
   await page.getByRole("textbox",{name:"Email address"}).fill("applicant@example.com");
   await page.getByRole("combobox",{name:"What are you enquiring about?"}).selectOption("Guided walkthrough");
   await page.locator('textarea[name="details"]').fill("We want to practise rural dispatch.");
   await page.getByRole("checkbox",{name:"I agree that Tokani may use these details"}).check();
   await page.getByRole("button",{name:"Send Simulator enquiry"}).click();
   await page.getByText("Vinaka—your enquiry has been sent.",{exact:true}).waitFor();
   assert.equal(submission.enquiryType,"simulator");
   assert.equal(submission.category,undefined);
   assert.equal(submission.business,"Example Couriers");
   assert.equal(submission.service,"Guided walkthrough");
   completed++;
   const pending=await tracker.settle();
   const details={requestFailures:tracker.requestFailures,pageErrors:tracker.pageErrors,httpFailures:tracker.httpFailures,pending};
   if(Object.values(details).some(v=>v.length))record(name,width,"navigation-journey","navigation-runtime",details);
  }catch(e){record(name,width,"navigation-journey","navigation-execution",String(e));}
  navigation.push({browser:name,width,completed,expected:10});
  await context.close();
 }
 }finally{await browser.close();}
}
await writeFile("visual-audit-evidence/results.json",JSON.stringify({scanned,expected:routes.length*10,navigation,failures,diagnostics},null,2));
console.log(JSON.stringify({scanned,expected:routes.length*10,navigation,failures,diagnostics},null,2));
assert.equal(scanned,routes.length*10,"All route/viewport combinations must execute");
assert.equal(navigation.reduce((sum,x)=>sum+x.completed,0),40,"All user-driven navigation and enquiry steps must complete");
assert.equal(failures.length,0,"Visual/accessibility audit has unresolved findings");
