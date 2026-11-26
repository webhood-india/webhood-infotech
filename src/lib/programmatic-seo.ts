import {markets,industries,type Market,type Industry} from "@/lib/seo-market-data";
import {services,products} from "@/lib/data";
export type Offering = {slug:string;title:string;short:string;detail?:string;description?:string;bullets:string[];kind:"service"|"product";price?:string;priceNote?:string;features?:string[];note?:string};
export type PageContext={market?:Market;industry?:Industry;offering:Offering};
export const offerings:Offering[]=[
 ...services.map(x=>({...x,kind:"service" as const})),
 ...products.map(x=>({...x,kind:"product" as const,bullets:x.features}))
];
export function getOffering(slug:string){return offerings.find(x=>x.slug===slug);}
export function getMarket(slug:string){return markets.find(x=>x.slug===slug);}
export function getIndustry(slug:string){return industries.find(x=>x.slug===slug);}
export function slugTitle(s:string){return s.split("-").map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(" ");}
export function getPagePath(ctx:PageContext){
 const {market,industry,offering}=ctx;
 if(market&&industry)return `/markets/${market.slug}/industries/${industry.slug}/${offering.slug}`;
 if(market)return `/markets/${market.slug}/${offering.slug}`;
 if(industry)return `/industries/${industry.slug}/${offering.slug}`;
 return "/";
}
export function marketPhrase(m:Market){
 if(m.slug==="united-states")return "the United States";
 if(m.slug==="united-kingdom")return "the United Kingdom";
 if(m.slug==="united-arab-emirates")return "the United Arab Emirates";
 if(m.slug==="netherlands")return "the Netherlands";
 return m.name;
}
export function getSeoTitle(ctx:PageContext){
 const {market,industry,offering}=ctx;
 const location=market?` in ${marketPhrase(market)}`:"";
 const sector=industry?` for ${industry.name}`:"";
 return `${offering.title}${sector}${location}`;
}
export function getSeoDescription(ctx:PageContext){
 const {market,industry,offering}=ctx;
 const sector=industry?` for ${industry.plural}`:" for businesses";
 const place=market?` in ${marketPhrase(market)}`:"";
 const raw=`Explore ${offering.title}${sector}${place} by Webhood Infotech. ${industry?.summary||offering.short}`;
 if(raw.length<=160)return raw;
 return `${raw.slice(0,157).replace(/\\s+\\S*$/,"")}…`;
}
export function getSeoKeywords(ctx:PageContext){
 const {market,industry,offering}=ctx;
 const base=[offering.title,`${offering.title} company`,`${offering.title} services`];
 if(industry)base.push(`${offering.title} for ${industry.name.toLowerCase()}`,`${industry.name.toLowerCase()} software`,...industry.buyerIntent.split(", ").slice(0,3));
 if(market)base.push(`${offering.title} in ${market.name}`,`${market.name} software development`,`${market.name} technology company`);
 if(market&&industry)base.push(`${industry.name.toLowerCase()} ${offering.title.toLowerCase()} ${market.name}`,`${market.name} ${industry.name.toLowerCase()} software`);
 return [...new Set([...base,"Webhood Infotech","custom software development"])];
}
function marketIntro(m?:Market){
 if(!m)return "We work with organizations that need technology to support real business workflows, customer experiences and operational goals.";
 return `Webhood Infotech works with businesses in ${marketPhrase(m)} through a remote-first project approach. ${m.marketNote} We discuss requirements, delivery expectations and collaboration arrangements before recommending a solution.`;
}
function industryIntro(i?:Industry){
 if(!i)return "The right solution starts with understanding the people, processes and outcomes behind the requirement.";
 return `${i.summary} A technology project should reflect these operating realities rather than force the organization into a generic workflow.`;
}
function fitText(o:Offering,i?:Industry,m?:Market){
 const target=i?i.plural:"businesses";
 const geo=m?` operating in ${marketPhrase(m)}`:"";
 if(o.kind==="service")return `For ${target}${geo}, ${o.title.toLowerCase()} can connect customer-facing experiences with the processes and information teams rely on. We begin by understanding the current environment, the intended users and the outcome that matters most. The final scope is custom quoted after discovery.`;
 return `${o.title} can support ${target}${geo} when its modules and workflows fit the way the organization operates. We confirm product fit, configuration, deployment, integrations and responsibilities before issuing a written proposal.`;
}
export function buildPageSections(ctx:PageContext){
 const {market:m,industry:i,offering:o}=ctx;
 const challenge=i?.challenges||["Disconnected tools and repeated manual work","Limited visibility across customer and operational workflows","Difficulty adapting systems as the business grows","Unclear ownership of data, integrations and support"];
 const workflow=i?.workflows||o.bullets.slice(0,3);
 const solutions=i?.solutions||o.bullets.slice(0,3);
 const geoNote=m?.localization||"We confirm applicable privacy, accessibility, tax, hosting and third-party requirements during discovery.";
 const isProduct=o.kind==="product";
 return [
 {eyebrow:"BUSINESS CONTEXT",title:`Understanding ${i?`${i.name.toLowerCase()} requirements`:"your business requirements"}`,intro:fitText(o,i,m),cards:[
  {title:"Start with the operating model",body:`We map how ${i?i.plural:"your teams"} currently work, who owns each step and where customers or colleagues experience friction. This creates a shared view of the real problem before features or technology choices are finalized.`},
  {title:"Prioritize practical outcomes",body:`The first release should address meaningful needs such as clearer information, fewer repeated steps, more consistent follow-up or better operational visibility. Priorities are agreed with stakeholders and connected to measurable business outcomes.`},
  {title:"Plan for the wider environment",body:`We consider existing software, data sources, user permissions, external providers and internal responsibilities. The result is a solution that fits the wider business environment rather than becoming another disconnected tool.`}
 ]},
 {eyebrow:"INDUSTRY CHALLENGES",title:`Challenges this solution can help address`,intro:i?`Common operating considerations for ${i.plural} include the following. The exact priorities differ by organization, scale and operating model.`:`We use discovery to identify the most important challenges in your current process and agree which should be addressed first.`,cards:challenge.map((x,n)=>({title:`Challenge ${String(n+1).padStart(2,"0")}`,body:`${x}. We review the current process, the people affected and the impact on service quality, efficiency or management visibility before defining a practical response.`}))},
 {eyebrow:"SOLUTION DESIGN",title:"A connected set of capabilities, not isolated features",intro:`${o.detail||o.description||o.short} The implementation is planned around the workflows and responsibilities that matter to the organization.`,cards:solutions.map((x,n)=>({title:x,body:`This capability is assessed in context: the users who need it, the information it depends on, the decisions it supports and the systems it may need to connect with. We define the expected behaviour and acceptance criteria as part of the project scope.`}))},
 {eyebrow:"WORKFLOW",title:"How the solution fits into day-to-day work",intro:`A successful implementation should make important activities easier to understand and manage. ${i?`For ${i.plural},`:"For your organization,"} the relevant workflows may include:`,cards:workflow.map((x,n)=>({title:`Workflow ${String(n+1).padStart(2,"0")}`,body:`${x}. We map the start point, people involved, information captured, approvals or hand-offs, exceptions and completion state. This helps avoid automating only the visible part of a process while leaving manual work elsewhere.`}))},
 {eyebrow:"IMPLEMENTATION",title:"A clear path from discovery to launch",intro:"The delivery plan is confirmed after the requirements, dependencies and acceptance criteria are understood. A typical engagement is organized into practical stages.",cards:[
  {title:"01 · Discovery",body:"Understand business goals, users, current systems, workflows, constraints and the outcomes expected from the project."},
  {title:"02 · Scope and design",body:"Confirm the feature scope, user journeys, data needs, technical approach, integrations, responsibilities and delivery milestones."},
  {title:"03 · Build and review",body:"Develop the agreed capabilities in stages, share progress and collect feedback against the documented requirements."},
  {title:"04 · Test and launch",body:"Validate key user journeys, permissions, data handling and integration behaviour before deployment and handover."}
 ]},
 {eyebrow:"TECHNICAL FOUNDATIONS",title:"Security, integrations and maintainability",intro:"Technical quality is considered throughout the project, not added as a final checklist. The exact controls depend on the application and its risk profile.",cards:[
  {title:"Access and data handling",body:"We define user roles, permissions, authentication expectations and appropriate handling of business or customer information. Backups, logging and operational security are discussed for the deployment environment."},
  {title:"Integration boundaries",body:"Where systems exchange information, we identify the source of truth, data fields, failure handling and third-party API constraints. External provider access and fees remain subject to provider terms."},
  {title:"Maintainable architecture",body:"The implementation should be understandable and supportable. We consider reusable components, documented decisions, performance, deployment and future enhancement needs."}
 ]},
 {eyebrow:isProduct?"OWNERSHIP & COMMERCIALS":"SCOPE & COMMERCIALS",title:isProduct?"Ownership, deployment and maintenance":"Custom scope, delivery and support",intro:isProduct?`${o.note||"Product scope and implementation responsibilities are confirmed in writing."} ${m?geoNote:"The customer and Webhood responsibilities are documented before implementation."}`:`Services are custom quoted. We prepare a proposal based on requirements, complexity, integrations, timeline and support expectations. ${m?geoNote:"Any local regulatory, tax or provider requirements are reviewed during discovery."}`,cards:isProduct?[
  {title:"Deployment and data",body:"The listed product is designed for own-server deployment, subject to the agreed architecture and environment. Server access, backups, infrastructure operations and recovery responsibilities are documented."},
  {title:"Maintenance coverage",body:"The product listing includes one year of maintenance. The written agreement defines eligible corrections, update coverage, support channels, response expectations and exclusions."},
  {title:"Additional charges",body:"GST, hosting, infrastructure, external provider fees, bank or acquiring charges, physical devices and separately requested customizations may be additional where applicable."}
 ]:[
  {title:"A proposal based on requirements",body:"The proposal defines deliverables, milestones, assumptions, exclusions, customer responsibilities, acceptance criteria and payment terms."},
  {title:"Transparent dependencies",body:"Third-party access, content readiness, data quality, approvals and feedback timelines can affect delivery. These dependencies are identified early."},
  {title:"Support after launch",body:"Maintenance, response arrangements, monitoring and future enhancements are agreed separately or as part of the project contract."}
 ]},
 {eyebrow:"LOCAL MARKET CONSIDERATIONS",title:m?`Planning for business in ${m.name}`:"Planning for your operating environment",intro:m?`${m.localization} These are planning considerations, not legal, tax or regulatory advice. Final requirements should be confirmed with qualified local advisers and relevant providers.`:"We confirm the relevant geography, language, privacy, accessibility, tax, hosting and payment requirements with you before finalizing scope.",cards:[
  {title:"Language and customer experience",body:`Content, terminology, support expectations and user journeys should make sense to the people using the system${m?` in ${m.name}`:""}. Translation or localization work is scoped according to the audiences and languages required.`},
  {title:"Privacy and compliance",body:"Data protection, consent, retention, access and security requirements vary by jurisdiction and industry. We identify the relevant requirements with the customer and do not claim regulatory certification unless separately verified."},
  {title:"Payments and third parties",body:"Payment availability, bank onboarding, transaction fees, tax rules and external service terms are controlled by the relevant providers and authorities. These are confirmed separately from Webhood software fees."}
 ]},
 {eyebrow:"WHY WEBHOOD",title:"A technology partner focused on useful delivery",intro:"Webhood Infotech was founded on 28 May 2020. The company reports 1,865+ websites delivered, clients in 25+ countries and 6+ years of experience. These are company-reported figures.",cards:[
  {title:"Business-first discovery",body:"We start with the problem, the intended users and the business result. This helps keep recommendations connected to practical needs."},
  {title:"Clear communication",body:"We discuss scope, trade-offs, dependencies and decisions in a structured way so stakeholders understand what is included and what remains open."},
  {title:"Long-term thinking",body:"We consider deployment, ownership, maintainability and post-launch responsibilities so the solution can be operated and improved over time."}
 ]},
 {eyebrow:"SUCCESS CRITERIA",title:"Define what a successful implementation should change",intro:`A useful project is measured by the difference it makes to the organization, not only by the number of screens or features delivered. ${i?`For ${i.plural}, success indicators should reflect the workflows and operational priorities identified during discovery.`:"We agree practical indicators with the stakeholders before delivery begins."}`,cards:[
  {title:"A better user experience",body:`Review whether the solution makes ${i?i.workflows[0].toLowerCase():"important customer and employee journeys"} clearer and easier to complete. Feedback from representative users helps validate whether the design solves the original problem.`},
  {title:"More reliable operations",body:`Consider whether the implementation improves visibility into ${i?i.challenges[0].toLowerCase():"key business processes"}, reduces repeated manual steps or makes responsibilities easier to understand. The relevant baseline and target are agreed with the customer.`},
  {title:"A foundation that can evolve",body:`Confirm that ownership, documentation, access, support and future change processes are understood. A successful launch should leave the organization with a solution it can operate and improve responsibly.`}
 ]},
 {eyebrow:"NEXT STEP",title:"Discuss your requirements with Webhood Infotech",intro:`Share the business context, the current process, the users involved and what you want to improve. ${isProduct?"We can review product fit and clarify configuration, deployment and inclusions.":"We will use the information to understand the scope and prepare a tailored quotation."}`,cards:[
  {title:"What to prepare",body:"A short description of the business, current workflow, user groups, must-have capabilities, existing systems and any important timeline."},
  {title:"What happens next",body:"The team reviews the enquiry, clarifies open questions and discusses whether the proposed solution is a good fit."},
  {title:"No technical specification required",body:"You do not need to arrive with a complete technical document. We can help organize the requirements during the discovery conversation."}
 ]}
 ];
}
export function buildPageFaqs(ctx:PageContext){
 const {market,industry,offering}=ctx;
 return [
 {q:`Does Webhood provide ${offering.title.toLowerCase()} for ${industry?.plural||"businesses"}${market?` in ${market.name}`:""}?`,a:`Webhood can discuss this requirement with organizations${market?` operating in ${market.name}`:""} . Final availability, scope and delivery arrangements are confirmed after reviewing your business needs and any local or third-party dependencies.`},
 {q:"How is the project priced?",a:offering.kind==="service"?"Services are custom quoted according to requirements, scope, integrations, complexity, delivery expectations and support needs. A written proposal is prepared after discovery.":`The listed product price and inclusions are reviewed against the required configuration. ${offering.note||""} GST and relevant third-party or infrastructure charges may be additional.`},
 {q:"Can the solution be customized?",a:"Customization can be assessed against the product or service scope. Requested changes are reviewed for impact on cost, timeline, architecture and maintenance, then documented in a proposal or change request."},
 {q:"How do we get started?",a:"Use the Start a Project form to share your business details, selected requirement and a short description. The project description is optional. The Webhood team can follow up to clarify the next steps."}
 ];
}
