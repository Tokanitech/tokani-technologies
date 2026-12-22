// Works through the Guided Enquiries demonstration as a visitor would.
// Used by visual-audit.mjs in both browser engines and at every width.
import assert from "node:assert/strict";

// One complete journey for each industry. "+" presses a counter once.
// `only` checks a conditional question that must appear after the answer before it.
const journeys=[
 {industry:"Tours and activities",business:"Sample Island Tours",next:/vehicle availability/,groups:[
  ["Island day trip",{only:"Would you like a private or shared experience?"},"Shared with other guests"],
  ["+More children",{only:"Which age range are the children in?"},"5 to 11"],
  ["Next month","Denarau","Yes, please",{only:"Where should we pick you up?"},"Hotel or resort"]]},
 {industry:"Travel agencies",business:"Sample Travel Agency",next:/group availability/,groups:[
  ["Group travel",{only:"How large is the group?"},"10 to 19","Coach transfers"],
  ["Nadi","Australia or New Zealand","Next month"],
  ["Complete travel package",{only:"What accommodation do you prefer?"},"Mid-range","Lowest fare"]]},
 {industry:"Transport services",business:"Sample Transport",next:/flight number/,groups:[
  ["Airport transfer",{only:"Are you arriving or departing?"},"Arriving"],
  ["#Where is the pickup?>Nadi Airport","#Where are you going?>Denarau","Return",{only:"When is the return journey?"},"Within a week"],
  ["1 to 3 bags","Next month"]]},
 {industry:"Trades and construction",business:"Sample Trades",next:/site visit/,groups:[
  ["Repair",{only:"What best describes the problem?"},"Not working","Electrical"],
  ["Suva area","Commercial",{only:"What should we know about site access?"},"After hours only"],
  ["Not sure yet","Within a month"]]},
 {industry:"Hotels and events",business:"Sample Bay Hotel",next:/room availability/,groups:[
  ["Wedding","31 to 80","In 3 to 6 months"],
  ["Outdoor","Catering needed",{only:"What style of meal service?"},"Buffet"],
  ["Rooms needed",{only:"About how many rooms?"},"11 to 25","A venue visit"]]},
];

const storage=page=>page.evaluate(()=>JSON.stringify({local:{...localStorage},session:{...sessionStorage},cookie:document.cookie}));

async function choose(demo,step){
 if(typeof step==="object"){await demo.getByRole("radiogroup",{name:step.only}).waitFor();return null;}
 if(step.startsWith("+")){await demo.getByRole("button",{name:step.slice(1),exact:true}).click();return null;}
 const [group,option]=step.startsWith("#")?step.slice(1).split(">"):[null,step];
 const scope=group?demo.getByRole("radiogroup",{name:group}):demo;
 await scope.getByRole("radio",{name:option,exact:true}).check();
 return option;
}

export async function auditGuidedDemo(page,{scan=async()=>{}}={}){
 const demo=page.getByTestId("guided-demo");
 const button=name=>demo.getByRole("button",{name,exact:true});
 const heading=name=>demo.getByRole("heading",{level:3,name,exact:true});
 const requests=[];
 // Next.js may prefetch pages with GET. Anything else could carry an answer.
 const onRequest=r=>{if(r.method()!=="GET"||/\/api\/|_vercel\/insights/.test(r.url()))requests.push(`${r.method()} ${r.url()}`);};
 page.on("request",onRequest);
 const saved=await storage(page), address=page.url();
 try{
  await button("Tours and activities").click();
  // Continue without an answer: stay, explain, and move focus to the question.
  await button("Continue").click();
  await demo.getByText("Choose an option to continue.",{exact:true}).waitFor();
  assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute("type")),"radio");
  // Radio options work from the keyboard.
  await page.keyboard.press("Space");
  assert.ok(await demo.getByRole("radio",{name:"Island day trip",exact:true}).isChecked());

  for(const {industry,business,next,groups} of journeys){
   if(industry!==journeys[0].industry)await button(industry).click(); else await button("Continue").click();
   assert.equal(await demo.locator('button[aria-pressed="true"]').textContent(),industry);
   const chosen=[];
   for(const [index,group] of groups.entries()){
    await demo.getByText(`Step ${index+1} of 4`,{exact:true}).waitFor();
    for(const step of group){const value=await choose(demo,step);if(value)chosen.push(value);}
    if(index===1)await scan(`${industry}: conditional question`);
    await button("Continue").click();
   }
   await heading("Check your request").waitFor();
   assert.equal(await page.evaluate(()=>document.activeElement?.textContent),"Check your request");
   for(const value of chosen)assert.equal(await demo.locator("dd strong").getByText(value,{exact:true}).count(),1,`${industry}: ${value} in the review`);
   await scan(`${industry}: review`);
   await button("Show what happens next").click();
   await demo.getByText("Demonstration complete. No enquiry or email was sent.",{exact:true}).waitFor();
   const customer=demo.getByTestId("customer-preview"),team=demo.getByTestId("business-preview");
   for(const preview of [customer,team])for(const value of chosen)assert.ok(await preview.locator("dd").getByText(value,{exact:true}).count()>=1,`${industry}: ${value} in the previews`);
   assert.ok((await customer.textContent()).includes(business));
   assert.match(await team.textContent(),next);
   assert.match(await demo.getByTestId("crm-preview").textContent(),/Optional integration, scoped separately/);
   await scan(`${industry}: previews`);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),true,`${industry}: no sideways scrolling`);
  }

  // Changing a parent answer removes the answers that depended on it.
  await button("Change answers").click();
  await button("Change venue and catering").click();
  await demo.getByRole("radio",{name:"No catering",exact:true}).check();
  assert.equal(await demo.getByRole("radiogroup",{name:"What style of meal service?"}).count(),0);
  await button("Continue").click();
  await heading("Check your request").waitFor();
  assert.equal(await demo.getByText("Buffet",{exact:true}).count(),0);
  await button("Show what happens next").click();
  assert.equal(await demo.getByText("Buffet",{exact:true}).count(),0);
  assert.equal(await demo.getByTestId("customer-preview").getByText("No catering",{exact:true}).count(),1);

  // Start again is clean, and Back keeps an answer.
  await button("Start again").click();
  await demo.getByText("Step 1 of 4",{exact:true}).waitFor();
  assert.equal(await demo.locator("input:checked").count(),0);
  for(const step of journeys[4].groups[0])await choose(demo,step);
  await button("Continue").click();
  await button("Back").click();
  assert.ok(await demo.getByRole("radio",{name:"Wedding",exact:true}).isChecked());

  assert.deepEqual(requests,[],"The demonstration must not send anything");
  assert.equal(await storage(page),saved,"The demonstration must not save anything");
  assert.equal(page.url(),address,"Answers must not reach the address bar");
  await page.reload({waitUntil:"load"});
  await demo.getByText("Step 1 of 4",{exact:true}).waitFor();
  assert.equal(await demo.locator("input:checked").count(),0,"A reload starts clean");
 }finally{page.off("request",onRequest);}
}
