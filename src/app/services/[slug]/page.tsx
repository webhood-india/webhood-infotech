import Link from "next/link";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {services} from "@/lib/data";
import {getServiceLongSections} from "@/lib/detail-content";
import DetailSectionRenderer from "@/components/DetailSectionRenderer";
import JsonLd from "@/components/JsonLd";

export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;const s=services.find(x=>x.slug===slug);
  return s?{title:s.title,description:s.short,keywords:[s.title,"custom development","business technology","Webhood Infotech"],alternates:{canonical:`https://webhoodinfotech.com/services/${s.slug}`},openGraph:{type:"website",title:s.title,description:s.short,url:`https://webhoodinfotech.com/services/${s.slug}`}}:{};
}
export default async function ServiceDetail({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const s=services.find(x=>x.slug===slug);if(!s)notFound();
  const sections=getServiceLongSections(s);
  return <>
    <section className="page-hero detail-hero">
      <div className="container detail-hero-inner">
        <div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / {s.title}</div>
        <span className="eyebrow">WEBHOOD SERVICES</span>
        <h1>{s.title}</h1>
        <p>{s.short}</p>
        <div className="detail-meta"><span>Discovery-led approach</span><span>Custom scope</span><span>Built for long-term use</span></div>
        <div className="detail-hero-action"><Link className="btn btn-primary" href={`/start-project?service=${s.slug}`}>Discuss Your Project ↗</Link></div>
      </div>
    </section>
    <section className="section detail-overview-section">
      <div className="container detail-overview">
        <div className="section-head"><span className="eyebrow">SERVICE OVERVIEW</span><h2>Technology shaped around the way your business works.</h2><p>{s.detail}</p></div>
        <div className="detail-overview-grid">
          <article className="detail-overview-card detail-overview-card-primary"><span className="detail-overview-number">01</span><h3>Understand the business</h3><p>We start with the people, workflows, customers and operational outcomes behind the requirement. This keeps the solution connected to a real business need.</p></article>
          <article className="detail-overview-card"><span className="detail-overview-number">02</span><h3>Shape the right solution</h3><p>We turn requirements into a considered scope covering experience, functionality, data, integrations and delivery priorities.</p></article>
          <article className="detail-overview-card"><span className="detail-overview-number">03</span><h3>Deliver with clarity</h3><p>Milestones, reviews, testing and handover help make progress visible and establish a practical path to launch.</p></article>
        </div>
      </div>
    </section>
    <section className="detail-guide-intro section-muted">
      <div className="container"><span className="eyebrow">INSIDE THE SERVICE</span><h2>What goes into a successful {s.title.toLowerCase()} project?</h2><p>Explore the key decisions, capabilities and delivery considerations that shape the work.</p></div>
    </section>
    <DetailSectionRenderer sections={sections} items={s.bullets} eyebrow={s.title.toUpperCase()} kind="service"/>
    <section className="section detail-delivery-section">
      <div className="container">
        <div className="section-head"><span className="eyebrow">DELIVERY FRAMEWORK</span><h2>A clear path from first conversation to launch.</h2><p>Each engagement is shaped around its own scope, dependencies and acceptance criteria.</p></div>
        <div className="detail-process-grid">
          {[["01","Discover","Understand goals, users, existing processes and technical constraints."],["02","Plan","Confirm requirements, scope, milestones, responsibilities and dependencies."],["03","Build","Design and develop the agreed experience, workflows and integrations."],["04","Validate","Review key journeys, test requirements and resolve agreed issues."],["05","Launch","Deploy, hand over and align on ongoing ownership and support."]].map(step=><article className="detail-process-card" key={step[0]}><span>{step[0]}</span><h3>{step[1]}</h3><p>{step[2]}</p></article>)}
        </div>
        <div className="detail-capability-panel"><div><span className="eyebrow">POTENTIAL DELIVERABLES</span><h3>What your engagement may include</h3><p>Final deliverables depend on the approved project scope and proposal.</p></div><div className="detail-capability-list">{s.bullets.map((item,i)=><span key={item}><i>✓</i>{item}</span>)}</div></div>
      </div>
    </section>
    <section className="section section-muted"><div className="container"><div className="detail-cta-panel"><div><span className="eyebrow">LET'S TALK ABOUT YOUR REQUIREMENTS</span><h2>Let's define the right scope for your business.</h2><p>Tell us what you want to achieve. We'll help you explore the right approach, priorities and next steps.</p></div><Link className="btn btn-primary" href={`/start-project?service=${s.slug}`}>Start a Project ↗</Link></div></div></section>
  </>;
}
