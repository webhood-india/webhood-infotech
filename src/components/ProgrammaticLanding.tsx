import Link from "next/link";
import type {PageContext} from "@/lib/programmatic-seo";
import {buildPageSections,buildPageFaqs,getSeoDescription,getSeoKeywords,getSeoTitle,getPagePath,marketPhrase} from "@/lib/programmatic-seo";

function jsonLd(value:unknown){return (JSON.stringify(value)||"null").replace(/</g,"\\u003c");}
export default function ProgrammaticLanding({context}:{context:PageContext}){
 const {market,industry,offering}=context;
 const sections=buildPageSections(context);
 const faqs=buildPageFaqs(context);
 const title=getSeoTitle(context);
 const description=getSeoDescription(context);
 const path=getPagePath(context);
 const url=`https://webhoodinfotech.com${path}`;
 const productPrice=offering.priceNote?.toLowerCase().includes("starting")?"":(offering.price?.replace(/[^0-9]/g,"")||"");
 const schemas:any[]=[
  {"@context":"https://schema.org","@type":"WebPage","name":title,"description":description,"url":url,"inLanguage":"en","isPartOf":{"@type":"WebSite","name":"Webhood Infotech","url":"https://webhoodinfotech.com"},"about":{"@type":offering.kind==="product"?"Product":"Service","name":offering.title}},
  {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
   {"@type":"ListItem","position":1,"name":"Home","item":"https://webhoodinfotech.com/"},
   ...(market?[{"@type":"ListItem","position":2,"name":market.name,"item":`https://webhoodinfotech.com/markets/${market.slug}`}]:[]),
   ...(industry?[{"@type":"ListItem","position":market?3:2,"name":industry.name,"item":market?`https://webhoodinfotech.com/markets/${market.slug}/industries/${industry.slug}`:`https://webhoodinfotech.com/industries/${industry.slug}`}]:[]),
   {"@type":"ListItem","position":(market?1:0)+(industry?1:0)+2,"name":offering.title,"item":url}
  ]},
  ...(offering.kind==="product"?[{"@context":"https://schema.org","@type":"Product","name":offering.title,"description":description,"brand":{"@type":"Brand","name":"Webhood Infotech"},"category":industry?`${industry.name} business software`:"Business software","audience":industry?{"@type":"BusinessAudience","audienceType":industry.name}:undefined,"offers":productPrice?{"@type":"Offer","price":productPrice,"priceCurrency":"INR","description":offering.note||"GST and applicable third-party charges may be additional.","url":url}:undefined}]:[{"@context":"https://schema.org","@type":"Service","name":offering.title,"serviceType":offering.title,"description":description,"audience":industry?{"@type":"BusinessAudience","audienceType":industry.name}:undefined,"provider":{"@id":"https://webhoodinfotech.com/#organization"},"areaServed":market?{"@type":"Country","name":market.name}:undefined,"url":url}]),
  {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))}
 ];
 const ctaHref=offering.kind==="service"?`/start-project?service=${offering.slug}&market=${market?.slug||""}&industry=${industry?.slug||""}`:`/start-project?product=${offering.slug}&market=${market?.slug||""}&industry=${industry?.slug||""}`;
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(schemas)}}/>
  <section className="page-hero programmatic-hero">
   <div className="container programmatic-hero-inner">
    <div className="breadcrumbs"><Link href="/">Home</Link>{market&&<> / <Link href={`/markets/${market.slug}`}>{market.name}</Link></>}{industry&&<> / <Link href={market?`/markets/${market.slug}/industries/${industry.slug}`:`/industries/${industry.slug}`}>{industry.name}</Link></>} / {offering.title}</div>
    <span className="eyebrow">{market?`SERVING ${market.name.toUpperCase()}`:"INDUSTRY SOLUTIONS"}{industry?` · ${industry.name.toUpperCase()}`:""}</span>
    <h1>{offering.title}{industry?<> for <span>{industry.name}</span></>:null}{market?<> in <span>{marketPhrase(market)}</span></>:null}</h1>
    <p>{getSeoDescription(context)}</p>
    <div className="programmatic-hero-tags">{market&&<span>{market.currencyCode} market context</span>}{market&&<span>{market.timezoneNote} collaboration</span>}{industry&&<span>{industry.name} workflows</span>}<span>{offering.kind==="service"?"Custom quotation":"Product implementation"}</span></div>
    <div className="programmatic-hero-actions"><Link className="btn btn-primary" href={ctaHref}>Start a Project ↗</Link><Link className="btn btn-outline" href="/contact-us">Contact Us</Link></div>
    {offering.kind==="product"&&<p className="programmatic-price-note">{market&&market.slug!=="india"?"International enquiries: request a localized quotation. ":""}India reference price: {offering.price}. {offering.priceNote}. GST extra. Confirm final scope and third-party charges in the proposal.</p>}
   </div>
  </section>
  <section className="section programmatic-proof">
   <div className="container programmatic-proof-grid">
    <div><strong>1,865+</strong><span>Websites delivered*</span></div><div><strong>25+</strong><span>Countries served*</span></div><div><strong>6+</strong><span>Years of experience*</span></div><div><strong>Since 2020</strong><span>Founded 28 May</span></div>
   </div>
   <div className="container"><p className="programmatic-disclaimer">*Company-reported figures supplied by Webhood Infotech.</p></div>
  </section>
  <section className="section programmatic-intro">
   <div className="container programmatic-intro-grid">
    <div><span className="eyebrow">LOCAL BUSINESS CONTEXT</span><h2>{industry?`Technology for ${industry.plural}`:`Technology for businesses`} {market?`in ${marketPhrase(market)}`:"with ambitious plans"}</h2></div>
    <div><p>{market?`${marketIntroText(market)} `:""}{industry?industry.summary:"We help organizations connect digital customer experiences with the business systems and workflows behind them."}</p><p>{industry?`Our approach considers ${industry.challenges.slice(0,3).join(", ").toLowerCase()}. `:"We start with discovery and a clear view of the desired outcome. "}{offering.short}</p><p>Every engagement is scoped around the organization, the users involved and the technical environment. The final deliverables, schedule, commercial terms and responsibilities are confirmed in a written proposal.</p></div>
   </div>
  </section>
  {sections.map((section,index)=><section className={`section programmatic-section ${index%2===1?"programmatic-section-muted":""}`} key={section.title}>
   <div className="container">
    <div className="programmatic-section-head"><span className="eyebrow">{section.eyebrow} · {String(index+1).padStart(2,"0")}</span><h2>{section.title}</h2><p>{section.intro}</p></div>
    <div className="programmatic-card-grid">{section.cards.map((card,i)=><article className="programmatic-card" key={card.title}><div className="programmatic-card-top"><span>{["◎","↗","◇","⌘"][i%4]}</span><small>{String(i+1).padStart(2,"0")}</small></div><h3>{card.title}</h3><p>{card.body}</p></article>)}</div>
   </div>
  </section>)}
  <section className="section programmatic-faq">
   <div className="container"><div className="programmatic-section-head"><span className="eyebrow">COMMON QUESTIONS</span><h2>Questions about {offering.title.toLowerCase()}{industry?` for ${industry.name.toLowerCase()}`:""}{market?` in ${marketPhrase(market)}`:""}</h2></div>
    <div className="programmatic-faq-grid">{faqs.map(f=><article key={f.q}><h3>{f.q}</h3><p>{f.a}</p></article>)}</div>
   </div>
  </section>
  <section className="section"><div className="container"><div className="detail-cta-panel"><div><span className="eyebrow">YOUR NEXT STEP</span><h2>Let's discuss your requirements.</h2><p>Tell us about your organization, current workflows and what you want to improve. Our team will review the enquiry and discuss a suitable next step.</p></div><Link className="btn btn-primary" href={ctaHref}>Start a Project ↗</Link></div></div></section>
  <section className="section programmatic-related"><div className="container"><div className="programmatic-section-head"><span className="eyebrow">EXPLORE MORE</span><h2>Related Webhood capabilities</h2></div><div className="programmatic-related-links">{offering.kind==="service"?<Link href="/products">Explore Webhood Products ↗</Link>:<Link href="/services">Explore Webhood Services ↗</Link>}{market&&<Link href={`/markets/${market.slug}`}>Explore solutions for {market.name} ↗</Link>}{industry&&<Link href={market?`/markets/${market.slug}/industries/${industry.slug}`:`/industries/${industry.slug}`}>Explore {industry.name} solutions ↗</Link>}</div></div></section>
 </>;
}
function marketIntroText(m:{name:string;marketNote:string}){
  return `Webhood Infotech works with organizations in ${m.name}. ${m.marketNote}`;
}
