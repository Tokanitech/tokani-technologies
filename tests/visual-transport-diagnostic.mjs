import { webkit } from "playwright";
import { writeFile, mkdir } from "node:fs/promises";
const browser=await webkit.launch();
const evidence=[];
try {
 for(const origin of ["http://127.0.0.1:3000","https://127.0.0.1:3443"]){
  const context=await browser.newContext({viewport:{width:390,height:900},ignoreHTTPSErrors:origin.startsWith("https:")});
  const page=await context.newPage();
  const requests=[],errors=[];
  page.on("requestfailed",r=>requests.push({url:r.url(),type:r.resourceType(),error:r.failure()?.errorText}));
  page.on("pageerror",e=>errors.push(String(e)));
  const response=await page.goto(origin+"/services",{waitUntil:"load",timeout:30000});
  const layout=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,cssToken:getComputedStyle(document.documentElement).getPropertyValue("--max").trim(),logoWidth:document.querySelector(".brand img")?.getBoundingClientRect().width,stylesheets:[...document.querySelectorAll('link[rel="stylesheet"]')].map(l=>({url:l.href,loaded:!!l.sheet}))}));
  const last=page.locator('main button[aria-pressed]').last();
  await last.focus();await page.keyboard.press("Enter");
  let keyboard=false;
  try{await last.and(page.locator('button[aria-pressed="true"]')).waitFor({state:"attached",timeout:3000});keyboard=true;}catch{}
  evidence.push({origin,status:response.status(),csp:response.headers()["content-security-policy"],layout,keyboard,requests,errors});
  await context.close();
 }
}finally{await browser.close();}
await mkdir("visual-audit-evidence",{recursive:true});
await writeFile("visual-audit-evidence/transport-comparison.json",JSON.stringify(evidence,null,2));
console.log("WEBKIT TRANSPORT DIAGNOSTICS",JSON.stringify(evidence));
