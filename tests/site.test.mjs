import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {businessProducts,getMaiProduct} from '../app/lib/product-catalogue.ts';
const base=process.env.TEST_BASE_URL||'http://localhost:3000';
const pages=['/','/industries','/industries/tourism-travel','/services','/services/website-development','/services/guided-enquiries','/engineering-assurance','/services/crm-workflows','/services/custom-systems','/products','/products/logistics-fulfilment','/products/logistics-fulfilment/request-access','/our-work','/case-studies','/about','/contact','/privacy','/case-studies/unravel-viti','/case-studies/dfc','/case-studies/jad','/case-studies/tala-leka','/case-studies/macquarie'];
const results=new Map();
for(const path of pages){test(`${path}: rendered content, metadata and valid internal links`,async()=>{const r=await fetch(base+path);assert.equal(r.status,200);const html=await r.text();results.set(path,html);assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1);const canonical=html.match(/rel="canonical" href="([^"]+)"/);assert.ok(canonical);assert.equal(new URL(canonical[1]).href,new URL(path,"https://www.tokani.com.fj").href);assert.match(html,/<meta name="description" content="[^"]+"/);assert.match(html,/<title>[^<]+<\/title>/);assert.ok(!html.includes('name="robots" content="noindex'));assert.match(html,/application\/ld\+json/);assert.ok(!html.includes('Zoho'));for(const match of html.matchAll(/href="(\/[^"?#]*)(?:[^"#]*)(?:#[^"]*)?"/g)){const href=match[1];if(href.startsWith('/_next')||href.startsWith('/brand')||href.startsWith('/portfolio'))continue;assert.ok(pages.includes(href),`unexpected internal link ${href}`);}assert.ok(!html.includes('/_vercel/insights/script.js'));});}
test('sitemap lists every intended public page exactly once',async()=>{const r=await fetch(base+'/sitemap.xml');assert.equal(r.status,200);const s=await r.text();const urls=[...s.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);assert.equal(urls.length,pages.length);assert.equal(new Set(urls).size,pages.length);for(const p of pages)assert.ok(urls.includes('https://www.tokani.com.fj'+(p==='/'?'':p)));});
test('robots allows production crawling and points to sitemap',async()=>{const r=await fetch(base+'/robots.txt');assert.equal(r.status,200);const s=await r.text();assert.match(s,/Allow: \//);assert.match(s,/Sitemap: https:\/\/www.tokani.com.fj\/sitemap.xml/);});
test('legacy URLs redirect to their replacements',async()=>{for(const [old,next]of [['/index.html','/'],['/solutions.html','/services'],['/story.html','/about'],['/how-we-work.html','/about#approach'],['/contact.html','/contact']]){const r=await fetch(base+old,{redirect:'manual'});assert.equal(r.status,308);assert.equal(new URL(r.headers.get('location'),base).href,base+next);}});
test('unknown services and case studies return 404',async()=>{for(const p of ['/services/missing','/case-studies/missing'])assert.equal((await fetch(base+p)).status,404);});
test('Vatudei Travel is removed from every page and its old link leads to the case studies',async()=>{
  for(const path of [...pages,'/sitemap.xml'])assert.doesNotMatch(await(await fetch(base+path)).text(),/vatudei/i,path);
  const r=await fetch(base+'/case-studies/vatudei',{redirect:'manual'});
  assert.equal(r.status,307);assert.equal(new URL(r.headers.get('location'),base).pathname,'/case-studies');
  assert.equal((await fetch(base+'/portfolio/portfolio-vatudei.jpg')).status,404);
});
test('form labels and mobile navigation control are rendered',async()=>{const s=await(await fetch(base+'/contact')).text();for(const field of ['name','business','email','phone','category','businessType','contact','details','consent'])assert.ok(s.includes(`name="${field}"`));assert.match(s,/aria-controls="main-navigation"/);assert.match(s,/aria-expanded="false"/);assert.match(s,/href="\/privacy"/);});
test('local images resolve and security response headers exist',async()=>{const home=await fetch(base+'/');assert.equal(home.headers.get('x-content-type-options'),'nosniff');assert.equal(home.headers.get('x-frame-options'),'DENY');const csp=home.headers.get('content-security-policy')||'';assert.match(csp,/default-src 'self'/);assert.match(csp,/frame-ancestors 'none'/);for(const p of ['/portfolio/portfolio-unravel.jpg','/portfolio/jad-team-current.webp','/portfolio/jad-storefront.jpg','/brand/tokani-logo-approved.webp'])assert.equal((await fetch(base+p)).status,200);});

test('service pages state the locked first-year value clearly',async()=>{const s=await(await fetch(base+'/services')).text();assert.match(s,/1 professional business email mailbox/);assert.match(s,/2 professional business email mailboxes/);assert.match(s,/SME digitisation package/);assert.ok(!s.includes('Website and CRM package'));});
test('DFC case study explains the interactive fare and planning work without claiming live fares',async()=>{const s=await(await fetch(base+'/case-studies/dfc')).text();assert.match(s,/Fare Pick Helper/);assert.match(s,/Before You Travel Planner/);assert.match(s,/general guidance rather than a live quote/);assert.match(s,/href="\/services\/custom-systems"/);assert.match(s,/portfolio\/portfolio-dfc\.jpg/);});

test('JAD case study credits the original build and shows current visual evidence alongside original-page comparisons',async()=>{const s=await(await fetch(base+'/case-studies/jad')).text();assert.match(s,/original JAD website/);assert.match(s,/second-generation revamp/);assert.match(s,/jad-team-current\.webp/);assert.match(s,/jad-storefront\.jpg/);assert.match(s,/See what changed, and why/);assert.match(s,/Groups and Visa pages were reported as unavailable/);});


test('case-study hub and detail pages expose strong discovery signals',async()=>{
  const hub=await(await fetch(base+'/case-studies')).text();
  assert.match(hub,/Fiji businesses\. Real digital work\./);
  for(const slug of ['unravel-viti','dfc','jad','macquarie']){
    assert.match(hub,new RegExp(`href="/case-studies/${slug}"`));
    const html=await(await fetch(base+`/case-studies/${slug}`)).text();
    assert.match(html,/Case study updated/);
    assert.ok(html.includes('"dateModified":"2026-12-23T00:10:00+12:00"'));
    assert.match(html,/"articleSection":"Client case studies"/);
    assert.match(html,/property="og:type" content="article"/);
    assert.match(html,/Related case studies/);
  }
});

test('JAD case-study metadata targets Fiji website and revamp intent',async()=>{
  const s=await(await fetch(base+'/case-studies/jad')).text();
  assert.match(s,/<title>JAD Travel Website &amp; SEO Case Study — Fiji \| Tokani Technologies<\/title>/);
  assert.match(s,/JAD Travel website: from original build to second-generation revamp\./);
  assert.match(s,/>23 December 2026<\/time>/);
  assert.match(s,/long-established Suva travel agency/);
  assert.match(s,/Fiji corporate travel/);
  assert.match(s,/structured data and route-specific search metadata/);
});

test('service pages link into relevant case-study clusters',async()=>{
  const websites=await(await fetch(base+'/services/website-development')).text();
  for(const slug of ['jad','unravel-viti']) assert.match(websites,new RegExp(`href="/case-studies/${slug}"`));
  const custom=await(await fetch(base+'/services/custom-systems')).text();
  assert.match(custom,/href="\/case-studies\/dfc"/);
  assert.match(custom,/"@type":"Service"/);
});

test('production robots metadata permits rich Google previews',async()=>{
  const s=await(await fetch(base+'/case-studies/jad')).text();
  assert.match(s,/name="googlebot" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1"/);
});

test('Tala Leka case study is discoverable and accurately labelled',async()=>{
  for(const path of ['/','/our-work','/case-studies','/services/custom-systems','/case-studies/unravel-viti']){
    const html=await(await fetch(base+path)).text();assert.match(html,/href="\/case-studies\/tala-leka"/);
  }
  const html=await(await fetch(base+'/case-studies/tala-leka')).text();
  assert.match(html,/fictional|Fictional/);assert.match(html,/No claims are made about delivery volumes/);
  for(const label of ['Operations','Order intake','Driver app','Merchant view','Monthly statement','Proof of delivery'])assert.ok(html.includes(label));
  assert.match(html,/href="\/portfolio\/tala-leka\/monthly-statement\.pdf"/);assert.match(html,/href="\/portfolio\/tala-leka\/proof-of-delivery\.pdf"/);
  assert.match(html,/href="\/services\/custom-systems"/);
});


test('Tala Leka sample documents are served as valid local PDFs',async()=>{
  for(const path of ['/portfolio/tala-leka/monthly-statement.pdf','/portfolio/tala-leka/proof-of-delivery.pdf']){
    const r=await fetch(base+path);assert.equal(r.status,200);assert.match(r.headers.get('content-type')||'',/^application\/pdf\b/i);
    const bytes=Buffer.from(await r.arrayBuffer());assert.ok(bytes.length>1000);assert.equal(bytes.subarray(0,5).toString(),'%PDF-');assert.match(bytes.subarray(-1024).toString(),/%%EOF/);
  }
});


test('Independent product portfolio identifies intended audiences, features, benefits and where to ask about availability', async()=>{
  const products=await(await fetch(base+'/products')).text();
  for(const [id,name] of [['mairez','MaiRez'],['mairun','MaiRun'],['maidelivery','MaiDelivery'],['maifleet','MaiFleet'],['maifinance','MaiFinance']]){
    const card=products.match(new RegExp('<article[^>]*id="'+id+'"[\\s\\S]*?<\\/article>'));
    assert.ok(card,id);
    for(const value of [name,'<strong>For:</strong>',`<h4>${getMaiProduct(id).featuresHeading}</h4>`,`<h4>${getMaiProduct(id).benefitHeading}</h4>`])assert.ok(card[0].includes(value),id+' missing '+value);
  }
  for(const channel of ['online stores','phone calls','email','social media','messaging apps','in-store sales'])assert.ok(products.includes(channel),channel);
  assert.match(products,/An e-commerce website is not required/);
  assert.match(products,/Direct integration with third-party sales channels is not implied/);
  assert.match(products,/Single sign-in/);
  assert.match(products,/we will confirm availability, integrations and fit/);
  assert.doesNotMatch(products,/Tala Leka Logistics|Unravel Viti/);
  const home=await(await fetch(base+'/')).text();
  assert.match(home,/href="\/products#business-products"/);
  assert.match(home,/Explore business products/);
  const legacy=await(await fetch(base+'/case-studies/tala-leka')).text();
  assert.doesNotMatch(legacy,/https:\/\/unravelfiji\.com\.fj\/tala-leka-logistics/);
  assert.match(legacy,/href="\/products\/logistics-fulfilment"/);
});

test('logistics details explain rural dispatch, offline driver mode and Simulator access', async () => {
  const products = await (await fetch(base + '/products')).text();
  assert.match(products, /href="\/products\/logistics-fulfilment"/);
  assert.match(products, /href="\/products\/logistics-fulfilment#simulator"/);
  const detail = await (await fetch(base + '/products/logistics-fulfilment')).text();
  for (const anchor of ['threshold-dispatch', 'offline-driver-mode', 'features', 'benefits', 'simulator']) {
    assert.ok(detail.includes(`href="#${anchor}"`));
    assert.ok(detail.includes(`id="${anchor}"`));
  }
  assert.match(detail, /Try offline driver mode with fictional deliveries in the Simulator/);
  assert.match(detail, /href="\/contact">ask us about availability and fit<\/a>/);
  assert.match(detail, /five distinct shoppers for a village or ten for a district/);
  assert.match(detail, /Premium orders bypass the Standard threshold/);
  assert.match(detail, /stay pending until the system confirms them/);
  assert.match(detail, /href="\/products\/logistics-fulfilment\/request-access">Request Simulator access<\/a>/);
  const enquiry = await (await fetch(base + '/products/logistics-fulfilment/request-access')).text();
  assert.match(enquiry, /<h1>Request Simulator access<\/h1>/);
  assert.match(enquiry, /Company or organisation name/);
  assert.match(enquiry, /required=""[^>]*name="business"|name="business"[^>]*required=""/);
  assert.match(enquiry, /Simulator access for my team/);
  assert.match(enquiry, /Guided walkthrough/);
  assert.match(enquiry, /Question about the logistics system/);
});

test('creative visual stories retain accessible controls and honest product context', async()=>{
  const home=await(await fetch(base+'/')).text();
  const services=await(await fetch(base+'/services')).text();
  assert.match(services,/Choose your business stage/);
  assert.match(services,/aria-pressed="true"/);
  assert.match(home,/home-products-heading/);
  assert.match(home,/Explore business products/);
  const logistics=await(await fetch(base+'/products/logistics-fulfilment')).text();
  assert.match(logistics,/Explore the roles/);
  assert.match(logistics,/Not live tracking/);
  assert.match(logistics,/Explore delivery stages/);
  assert.match(logistics,/fictional deliveries/);
  const products=await(await fetch(base+'/products')).text();
  assert.match(products,/Illustrative job costs/);
  assert.match(products,/Example only/);
  const about=await(await fetch(base+'/about')).text();
  assert.match(about,/Explore the four stages/);
});


test('client solution approach links business decisions to evidenced work', async () => {
  for (const path of ['/', '/about']) {
    const html = await (await fetch(base + path)).text();
    for (const slug of ['unravel-viti', 'tala-leka', 'jad', 'dfc']) {
      assert.ok(html.includes('href="/case-studies/' + slug + '"'), path + ' missing ' + slug);
    }
    assert.match(html, /id="approach"/);
  }
  const home = await (await fetch(base + '/')).text();
  assert.match(home, /We understand your business before we build your technology/);
  assert.match(home, /href="\/about#approach"/);
  const about = await (await fetch(base + '/about')).text();
  assert.match(about, /acceptance criteria/);
  assert.match(about, /do not claim measured business benefits or certification without evidence/);
});

test('guided enquiry and assurance pages are discoverable and retain honest scope', async()=>{
  for(const path of ['/','/services','/services/website-development','/case-studies/unravel-viti']){
    const html=await(await fetch(base+path)).text();
    assert.match(html,/href="\/services\/guided-enquiries(?:#demo)?"/);
    assert.match(html,/href="\/engineering-assurance"/);
  }
  const demo=await(await fetch(base+'/services/guided-enquiries')).text();
  for(const label of ['Airport transfer','Cultural experience','Trades and construction','Hotels and events','Fictional business','Interactive demonstration.','No enquiry or email will be sent','Advanced enquiry functionality','does not guarantee delivery to an inbox','Not every project includes CRM','not a confirmed booking, quotation or payment'])assert.ok(demo.includes(label),label);
  assert.doesNotMatch(demo,/<form(?:\s|>)/);
  const assurance=await(await fetch(base+'/engineering-assurance')).text();
  assert.match(assurance,/does not claim formal ISO certification/);
  const study=await(await fetch(base+'/case-studies/unravel-viti')).text();
  assert.match(study,/A guided enquiry, not just a contact form/);
  assert.match(study,/Two connected communications/);
  assert.match(study,/not a confirmed booking/);
});


// Text between tags inside <main>, for checking wording only.
const visibleText=html=>[...html.slice(html.indexOf('<main'),html.indexOf('</main>')).matchAll(/>([^<>]+)</g)].map(m=>m[1].trim()).join(' ');
test('guided enquiries page sells outcomes, offers five industries and keeps its search setup',async()=>{
  const html=await(await fetch(base+'/services/guided-enquiries')).text();
  const text=visibleText(html);
  assert.match(html,/<h1[^>]*>Better enquiries\. Less back-and-forth\.<\/h1>/);
  assert.match(html,/<title>Guided Enquiry &amp; Lead Capture Solutions in Fiji/);
  assert.match(html,/<meta name="description" content="Help customers send clearer service enquiries with custom guided forms, structured business notifications and optional CRM integrations from Tokani Technologies\."/);
  assert.match(html,/href="#demo"[^>]*>Try an example/);assert.match(html,/id="demo"/);
  const selector=html.match(/<div[^>]*role="group"[^>]*aria-label="Choose an industry"[\s\S]*?<\/div>/)?.[0]||'';
  assert.equal((selector.match(/<button/g)||[]).length,5);
  for(const industry of ['Tours and activities','Travel agencies','Transport services','Trades and construction','Hotels and events'])assert.ok(selector.includes(industry),industry);
  assert.equal((selector.match(/aria-pressed="true"/g)||[]).length,1);
  for(const heading of ['From a message to a useful request.','Built around your business.','Make your website work harder.','What could a better enquiry process do for your business?'])assert.ok(text.includes(heading),heading);
  assert.equal((html.match(/<details/g)||[]).length,10);
  const structured=[...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).flat();
  const service=structured.find(x=>x['@type']==='Service');
  assert.equal(service?.name,'Guided Enquiries');assert.equal(service.url,'https://www.tokani.com.fj/services/guided-enquiries');
  assert.ok(!('offers' in service)&&!('aggregateRating' in service)&&!('review' in service));
  assert.ok(structured.some(x=>x['@type']==='BreadcrumbList'));
});
test('guided enquiries page makes no measured, certified or unlimited claims',async()=>{
  const html=await(await fetch(base+'/services/guided-enquiries')).text();
  const text=visibleText(html);
  assert.doesNotMatch(text,/\d\s?(?:%|percent|x more|times more)/i);
  assert.doesNotMatch(text,/unlimited|testimonial|certified|guaranteed (?:leads|results|sales)|increase(?:s|d)? (?:your )?(?:sales|conversions)|typeform|jotform|hubspot/i);
  assert.match(text,/A website with an agreed guided enquiry and email workflow\. Custom journeys with conditional questions are scoped separately\./);
  for(const link of html.matchAll(/href="([^"]*\/contact[^"]*)"/g))assert.equal(link[1],'/contact','Contact links carry no parameters');
});
test('services pages lead to guided enquiries in the right context',async()=>{
  const get=async path=>(await fetch(base+path)).text();
  const services=await get('/services');
  assert.match(services,/Help customers tell you what they need\./);
  assert.match(services,/href="\/services\/guided-enquiries"[^>]*>See how it works/);
  for(const slug of ['website-development','crm-workflows','custom-systems']){
    const main=(await get('/services/'+slug)).match(/<main[\s\S]*<\/main>/)?.[0]||'';
    assert.match(main,/href="\/services\/guided-enquiries"/,slug);
  }
});

test('homepage highlights each business product directly and retains public tools', async()=>{
  const home=await(await fetch(base+'/')).text();
  const products=await(await fetch(base+'/products')).text();
  assert.ok(home.indexOf('id="platforms"') < home.indexOf('id="approach"'));
  const section=home.match(/<section[^>]*id="platforms"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  for(const [id,name] of [['mairez','MaiRez'],['mairun','MaiRun'],['maidelivery','MaiDelivery'],['maifleet','MaiFleet'],['maifinance','MaiFinance']]){
    const link=section.match(new RegExp('<a[^>]*href="/products#'+id+'"[^>]*>[\\s\\S]*?<\\/a>'));
    assert.ok(link,id);
    assert.ok(link[0].includes(name),name);
    assert.ok(products.includes('id="'+id+'"'),id+' on the Products page');
  }
  for(const id of ['careers','quote-my-job']){
    assert.ok(section.includes('href="/products#'+id+'"'));
    assert.ok(products.includes('id="'+id+'"'));
  }
});

test('general enquiry starts with categories and simulator options remain separate',async()=>{
  const html=await(await fetch(base+'/contact')).text();
  const contact=html.match(/<select[^>]*name="category"[^>]*>[\s\S]*?<\/select>/)?.[0];
  assert.ok(contact);
  for(const label of ['Website Development','Software Services','Integrations and Automation','Business Technology Consultation','Other Requirements']) assert.ok(contact.includes(label),label);
  assert.doesNotMatch(contact,/Yavu|MaiRun|TravelOps|Simulator access for my team/);
  assert.doesNotMatch(html,/<select[^>]*name="service"/);
  const sim=await(await fetch(base+'/products/logistics-fulfilment/request-access')).text();
  const simulator=sim.match(/<select[^>]*name="service"[^>]*>[\s\S]*?<\/select>/)?.[0];
  assert.ok(simulator);
  assert.match(simulator,/Guided walkthrough/);
  assert.doesNotMatch(simulator,/MaiRez|MaiFinance|Yavu/);
});

test('Tokani product icons are present, consistent in the homepage and catalogue, and decorative', async () => {
  const home = await (await fetch(base + '/')).text();
  const products = await (await fetch(base + '/products')).text();
  for (const id of ['mairez', 'mairun', 'maidelivery', 'maifleet', 'maifinance']) {
    const tile = home.match(new RegExp('<a[^>]*href="/products#' + id + '"[^>]*>[\\s\\S]*?<\\/a>'));
    const card = products.match(new RegExp('<article[^>]*id="' + id + '"[^>]*>[\\s\\S]*?<\\/article>'));
    assert.ok(tile && card, id);
    const svg = (markup, variant) => {
      const icon = markup.match(new RegExp('<svg(?=[^>]*data-tokani-icon="' + variant + '")[^>]*>[\\s\\S]*?<\\/svg>'));
      assert.ok(icon, id + ' missing ' + variant);
      assert.match(icon[0], /aria-hidden="true"/);
      assert.match(icon[0], /focusable="false"/);
      // Duotone path geometry matches across the two card sizes.
      return [...icon[0].matchAll(/ d="([^"]+)"/g)].map(m => m[1]);
    };
    const small = svg(tile[0], 'tile');
    assert.ok(small.length > 0, id);
    assert.deepEqual(small, svg(card[0], 'large'));
  }
  const license = await fetch(base + '/licenses/phosphor-icons.txt');
  assert.equal(license.status, 200);
  assert.match(await license.text(), /MIT License/);
});

test('homepage shows every service price without interaction and matches the service pages', async () => {
  const home = await (await fetch(base + '/')).text();
  const section = home.match(/<section[^>]*id="services"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.doesNotMatch(section, /<button|<details|aria-pressed| hidden[=>]/);
  for (const [slug, stage, meaning, price] of [
    ['website-development', 'Yavu', 'Foundation', 'FJD 500'],
    ['crm-workflows', 'Tubu', 'Growth', 'FJD 1,650'],
    ['custom-systems', 'Qaqa', 'Strength', 'From FJD 2,500'],
  ]) {
    const card = section.split('<article').find(part => part.includes(`href="/services/${slug}"`));
    assert.ok(card, slug);
    for (const value of [stage, meaning, `<strong>${price}</strong>`]) assert.ok(card.includes(value), `${slug} missing ${value}`);
    assert.ok((await (await fetch(`${base}/services/${slug}`)).text()).includes(price), `${slug} price differs`);
  }
});

test('homepage follows the agreed journey order with one H1 and stable section anchors', async () => {
  const home = await (await fetch(base + '/')).text();
  assert.match(home, /<h1>Technology that helps your business grow\.<\/h1>/);
  const order = ['top', 'services', 'industries', 'platforms', 'work', 'case-studies', 'approach', 'story', 'contact'].map(id => home.indexOf(`id="${id}"`));
  assert.ok(order.every(position => position > 0), 'missing section anchor');
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  const hero = home.match(/<section[^>]*id="top"[\s\S]*?<\/section>/)[0];
  assert.deepEqual([...hero.matchAll(/<a[^>]*href="([^"]+)"/g)].map(m => m[1]), ['/contact', '/services']);
});

test('homepage shows features, benefits and an availability label for each product, without unverified claims', async () => {
  const home = await (await fetch(base + '/')).text();
  const main = home.match(/<main[\s\S]*?<\/main>/)[0];
  assert.match(main, /<h3>MaiHQ<\/h3>/);
  assert.match(main, /command centre designed for the Mai family/);
  const text = visibleText(main);
  for (const product of businessProducts) for (const value of [product.homeFeatures, product.homeBenefit]) assert.ok(text.includes(value), product.id);
  assert.doesNotMatch(main, /product concept|exploratory|release gated|controlled rollout|coming soon/i);
  assert.doesNotMatch(main, /available now|now live|start your trial/i);
  assert.doesNotMatch(home, /href="[^"]*maihq/i);
  assert.doesNotMatch(home, /ISO[ -]?\d|ISO certif|guaranteed security|100% secure/i);
  const work = home.match(/<section[^>]*id="work"[\s\S]*?<\/section>/)[0];
  for (const label of ['The problem', 'What we developed', 'The benefit']) assert.equal(work.split(`<dt>${label}</dt>`).length - 1, 3, label);
});

// The wording is written out here on purpose, so changing a product's readiness needs a deliberate test change.
const publicReadiness = {
  mairez: 'Planned',
  maifinance: 'Being explored',
  mairun: 'Demonstration stage',
  maidelivery: 'Existing solution — enquire about availability',
  maifleet: 'Planned',
  maihq: 'In development',
};
const readinessPages = {
  '/': ['mairez', 'maifinance', 'mairun', 'maidelivery', 'maifleet', 'maihq'],
  '/products': ['mairez', 'maifinance', 'mairun', 'maidelivery', 'maifleet', 'maihq'],
  '/industries': ['mairun', 'maidelivery', 'maifleet'],
  '/industries/tourism-travel': ['mairez', 'maifinance', 'maihq'],
  '/products/logistics-fulfilment': ['maidelivery'],
  '/products/logistics-fulfilment/request-access': ['maidelivery'],
};

test('every page that presents a Mai product shows the same accurate availability label', async () => {
  for (const [id, label] of Object.entries(publicReadiness)) assert.equal(getMaiProduct(id).label, label, id);
  for (const path of pages) {
    const html = (await (await fetch(base + path)).text()).replace(/<!-- -->/g, '');
    const shown = [...html.matchAll(/<span[^>]*data-availability="([a-z]+)"[^>]*><span class="sr-only">Availability: <\/span>([^<]+)<\/span>/g)];
    assert.deepEqual([...new Set(shown.map(match => match[1]))].sort(), [...(readinessPages[path] ?? [])].sort(), path);
    for (const [, id, label] of shown) assert.equal(label, publicReadiness[id], `${path} ${id}`);
  }
});

test('no page shows internal readiness wording or claims that a Mai product is already operating', async () => {
  const internal = /product concept|exploratory concept|release[ -]gate|controlled rollout|product direction|coming soon|project status/i;
  const launchClaims = /available now|now live|now available|fully operational|start your trial/i;
  for (const path of pages) {
    const html = (await (await fetch(base + path)).text()).replace(/<!-- -->/g, '');
    for (const pattern of [internal, launchClaims]) assert.equal(html.match(pattern)?.[0], undefined, path);
    // Stage wording belongs to the Mai labels. Client work and services never carry it.
    if (!readinessPages[path]) assert.equal(visibleText(html).match(/demonstration stage|in development|planned capabilit|being explored/i)?.[0], undefined, path);
  }
});

test('customers without recorded permission are not named on any page', async () => {
  // Hashes keep the names out of this public repository. Hash the name in lower case with no spaces.
  const unapproved = new Set(['ae7477bb2f84129163faf5d5a679099c6f2dab57d8e720aac59f04effc3aecd2']);
  const digest = value => createHash('sha256').update(value).digest('hex');
  for (const path of [...pages, '/sitemap.xml']) {
    const words = (await (await fetch(base + path)).text()).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    words.forEach((word, index) => {
      for (const value of [word, word + (words[index + 1] ?? '')]) assert.ok(!unapproved.has(digest(value)), `${path}: unapproved customer reference`);
    });
  }
  // The sample screenshots must be the local copies with neutral names.
  const html = await (await fetch(base + '/case-studies/tala-leka')).text();
  assert.match(html, /initial retail merchant operation/);
  assert.doesNotMatch(html, /cloudinary[^"]*simulation-/);
  assert.doesNotMatch(await readFile(new URL('../next.config.ts', import.meta.url), 'utf8'), /simulation-/);
  for (const name of ['operations', 'intake', 'driver', 'merchant']) assert.equal((await fetch(`${base}/portfolio/tala-leka/simulation-${name}.webp`)).status, 200, name);
});

test('verified search results appear with their date and lead to the right case study', async () => {
  const work = await (await fetch(base + '/our-work')).text();
  for (const [slug, name, ref] of [['jad', 'JAD Travel', 'E01'], ['macquarie', 'Macquarie Travelworld', 'E06']]) {
    const card = work.split('<article').find(part => part.includes(`href="/case-studies/${slug}"`));
    assert.ok(card, slug);
    assert.equal((card.match(/data-search-badge=/g) || []).length, 1, slug);
    assert.ok(card.includes(`data-search-badge="${ref}"`), slug);
    assert.match(card, /aria-label="Read the case study: [^"]*Google page 1 for “Corporate travel management Fiji”[^"]*December 2026"/);
    assert.equal((card.match(/<a[\s>]/g) || []).length, 1, `${slug} card must stay a single link`);

    const study = await (await fetch(`${base}/case-studies/${slug}`)).text();
    assert.equal((study.match(new RegExp(`data-search-badge="[^"]+"[^>]*href="/case-studies/${slug}#search-visibility"|href="/case-studies/${slug}#search-visibility"[^>]*data-search-badge="[^"]+"`, 'g')) || []).length, 2, slug);
    assert.equal((study.match(/id="search-visibility"/g) || []).length, 1);
    assert.match(study, /<time dateTime="2026-12-22">22 December 2026<\/time>/);
    assert.match(study, /How this was measured/);
    assert.match(study, /Rankings may vary by location, device and search conditions\./);
    assert.ok(study.replace(/<!-- -->/g, '').includes(`${name} named, with a link to its website, in 4 of 4 checks`));
  }
});

test('search results stay with the client they belong to and unapproved claims are absent', async () => {
  const text = async path => (await (await fetch(base + path)).text()).replace(/<!-- -->/g, '');
  const jad = await text('/case-studies/jad');
  const macquarie = await text('/case-studies/macquarie');
  assert.match(jad, /at positions 7, 7, 7 and 8/);
  assert.match(macquarie, /at positions 3, 6, 6 and 6/);
  for (const ref of ['E06', 'E07']) assert.ok(!jad.includes(`data-search-badge="${ref}"`));
  for (const ref of ['E01', 'E02']) assert.ok(!macquarie.includes(`data-search-badge="${ref}"`));
  for (const path of ['/', '/our-work', '/case-studies/jad', '/case-studies/macquarie']) {
    assert.doesNotMatch(await text(path), /“Corporate travel Fiji”|Top 3 organic|Google (?:partner|certified|approved)/i, path);
  }
  for (const path of ['/case-studies/dfc', '/case-studies/unravel-viti', '/case-studies/tala-leka', '/case-studies', '/services']) {
    assert.ok(!(await text(path)).includes('data-search-badge'), path);
  }
});

test('case-study structured data is valid and makes no rating or award claim', async () => {
  for (const slug of ['jad', 'macquarie']) {
    const html = await (await fetch(`${base}/case-studies/${slug}`)).text();
    const data = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])).flat();
    const article = data.find(item => item['@type'] === 'Article');
    assert.equal(article?.url, `https://www.tokani.com.fj/case-studies/${slug}`);
    assert.ok(article.headline && article.description && article.image && article.dateModified);
    assert.ok(data.some(item => item['@type'] === 'BreadcrumbList'));
    assert.doesNotMatch(JSON.stringify(data), /aggregateRating|"Review"|"award"/);
  }
});

test('homepage says who Tokani helps, shows the five steps in order and names no product above the fold', async () => {
  const home = await (await fetch(base + '/')).text();
  const hero = home.match(/<section[^>]*id="top"[\s\S]*?<\/section>/)[0];
  assert.match(hero, /Your friend in technology/);
  assert.match(hero, /tour operators and shops to transport companies and schools/);
  assert.doesNotMatch(hero, /Yavu|Tubu|Qaqa|Mai[A-Z]/);
  const section = home.match(/<section[^>]*id="services"[\s\S]*?<\/section>/)[0];
  const steps = ['Establish your digital presence', 'Connect with your customers', 'Organise your business', 'Simplify everyday operations', 'Grow with technology that fits your needs'].map(step => section.indexOf(`<h3>${step}</h3>`));
  assert.ok(steps.every(position => position > 0), 'missing step');
  assert.deepEqual(steps, [...steps].sort((a, b) => a - b));
  const industries = home.match(/<section[^>]*id="industries"[\s\S]*?<\/section>/)[0];
  assert.match(industries, /href="\/industries\/tourism-travel"/);
  for (const id of ['transport-logistics', 'small-business', 'education', 'enterprise']) assert.ok(industries.includes(`href="/industries#${id}"`), id);
});

test('industry pages cover the agreed audiences and say how each step would be delivered', async () => {
  const hub = await (await fetch(base + '/industries')).text();
  for (const id of ['transport-logistics', 'small-business', 'education', 'enterprise']) assert.ok(hub.includes(`id="${id}"`), id);
  const html = await (await fetch(base + '/industries/tourism-travel')).text();
  const text = visibleText(html);
  for (const audience of ['Tour and activity operators', 'Transfer operators', 'Travel agencies', 'Independent guides', 'Homestays and small accommodation', 'Village and community tourism']) assert.ok(text.includes(audience), audience);
  assert.equal((html.match(/data-delivery="project"/g) || []).length, 3);
  assert.equal((html.match(/data-delivery="mai"/g) || []).length, 4);
  assert.equal((html.match(/data-delivery="partner"/g) || []).length, 1);
  assert.match(text, /Ask us about availability and fit/);
  assert.match(text, /Tokani does not hold your customers’ money/);
  assert.doesNotMatch(text, /guarantee|\d\s?%|top of Google|increase(?:s|d)? (?:your )?(?:bookings|sales)/i);
  const service = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1])).flat().find(item => item['@type'] === 'Service');
  assert.equal(service?.url, 'https://www.tokani.com.fj/industries/tourism-travel');
  assert.ok(!('offers' in service) && !('aggregateRating' in service));
});

test('MaiHQ is described as shared and included, and Tokani is never described as handling money', async () => {
  for (const path of ['/', '/products']) assert.match(await (await fetch(base + path)).text(), /designed to come with any Mai product you use, not as a separate purchase/, path);
  const products = visibleText(await (await fetch(base + '/products')).text());
  assert.match(products, /each product is designed to work without the others/);
  for (const part of ['Single sign-in', 'Dashboards and reports', 'Accounts and subscriptions']) assert.ok(products.includes(part), part);
  for (const path of pages) {
    const text = visibleText(await (await fetch(base + path)).text());
    assert.doesNotMatch(text, /Tokani ONE|Operations Command Cent/i, path);
    assert.doesNotMatch(text, /MaiPay|Tokani (?:is|as) a (?:bank|payment processor|wallet)|we (?:process|hold) (?:your )?(?:payments|funds)/i, path);
  }
});

test('every case study answers the same questions and shows only verified results', async () => {
  for (const slug of ['unravel-viti', 'dfc', 'jad', 'macquarie', 'tala-leka']) {
    const html = await (await fetch(`${base}/case-studies/${slug}`)).text();
    const glance = html.match(/<dl class="case-glance">[\s\S]*?<\/dl>/)?.[0];
    assert.ok(glance, slug);
    for (const label of ['What the business needed', 'The problem', 'What we delivered', 'The intended benefit', 'Results we can show']) assert.ok(glance.includes(`<dt>${label}</dt>`), `${slug} ${label}`);
    const verified = ['jad', 'macquarie'].includes(slug);
    assert.equal(glance.includes('href="#search-visibility"'), verified, slug);
    assert.ok(glance.includes(verified ? 'We have not measured sales or enquiry numbers' : 'We have not published measured business results'), slug);
  }
});

test('footer links to the story and the approach separately',async()=>{
  const html=await(await fetch(base+'/')).text();
  const footer=html.slice(html.indexOf('<footer'));
  assert.match(footer,/href="\/about">Our story</);
  assert.match(footer,/href="\/about#approach">Our approach</);
  assert.match(await(await fetch(base+'/about')).text(),/id="approach"/);
});
