import { chromium, webkit } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const base=process.env.TEST_BASE_URL||"http://127.0.0.1:3000";
const routes=["/","/services","/services/website-development","/services/crm-workflows","/services/custom-systems","/products","/products/logistics-fulfilment","/our-work","/case-studies","/about","/contact","/privacy","/case-studies/unravel-viti","/case-studies/vatudei","/case-studies/dfc","/case-studies/jad","/case-studies/tala-leka"];
const failures=[]; let scanned=0;
const diagnostics=[];
await mkdir("visual-audit-evidence",{recursive:true});
function record(browser,width,path,check,details){failures.push({browser,width,path,check,details});}
for(const [name,engine,widths] of [["chromium",chromium,[320,390,768,1024,1440]],["webkit",webkit,[390,1440]]]){
 const browser=await engine.launch({headless:true});
 try {
 for(const width of widths){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce",ignoreHTTPSErrors:base.startsWith("https://127.0.0.1:") });
  const page=await context.newPage();
  let requestFailures=[], pageErrors=[];
  page.on("requestfailed",r=>{if(["stylesheet","script"].includes(r.resourceType()))requestFailures.push({url:r.url(),error:r.failure()?.errorText,type:r.resourceType()});});
  page.on("pageerror",e=>pageErrors.push(String(e)));
  for(const path of routes){
   const before=failures.length;
   requestFailures=[];pageErrors=[];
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
    const ranges=page.locator('main input[type="range"]');
    if(await ranges.count()){
     const range=ranges.first(); const old=await range.inputValue();await range.focus();await page.keyboard.press("ArrowRight");
     if(await range.inputValue()===old)record(name,width,path,"range","Arrow key did not change value");
    }
    if(requestFailures.length||pageErrors.length)diagnostics.push({browser:name,width,path,requestFailures,pageErrors});
    if(requestFailures.length||pageErrors.length)record(name,width,path,"asset-or-runtime",{requestFailures,pageErrors});
    scanned++;
   } catch(e){record(name,width,path,"execution",String(e));}
   if(failures.length>before)await page.screenshot({path:`visual-audit-evidence/${name}-${width}-${path.replaceAll("/","_")||"home"}.png`,fullPage:true}).catch(()=>{});
  }
  await context.close();
 }
 }finally{await browser.close();}
}
await writeFile("visual-audit-evidence/results.json",JSON.stringify({scanned,expected:119,failures,diagnostics},null,2));
console.log(JSON.stringify({scanned,expected:119,failures,diagnostics},null,2));
assert.equal(scanned,119,"All route/viewport combinations must execute");
assert.equal(failures.length,0,"Visual/accessibility audit has unresolved findings");
