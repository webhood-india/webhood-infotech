import Link from "next/link";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {products} from "@/lib/data";
import {getProductLongSections} from "@/lib/detail-content";
import DetailSectionRenderer from "@/components/DetailSectionRenderer";
import JsonLd from "@/components/JsonLd";

export function generateStaticParams(){return products.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;const p=products.find(x=>x.slug===slug);
  return p?{title:p.title,description:p.short,keywords:[p.title,"business software","one-time software price","Webhood Infotech"],alternates:{canonical:`https://webhoodinfotech.com/products/${p.slug}`},openGraph:{type:"website",title:p.title,description:p.short,url:`https://webhoodinfotech.com/products/${p.slug}`}}:{};
}
export default async function ProductDetail({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const p=products.find(x=>x.slug===slug);if(!p)notFound();
  const sections=getProductLongSections(p);
  return <>
    <section className="page-hero detail-hero product-detail-hero">
      <div className="container detail-hero-inner">
        <div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/products">Products</Link> / {p.title}</div>
        <span className="eyebrow">WEBHOOD SOFTWARE</span>
        <h1>{p.title}</h1>
        <p>{p.short}</p>
        <div className="product-price detail-product-price">{p.price}</div>
        <div className="price-note">{p.priceNote} · GST extra</div>
        <div className="detail-meta"><span>One-time Webhood software price</span><span>One year maintenance included</span><span>Own-server deployment</span></div>
        <div className="detail-hero-action"><Link className="btn btn-primary" href={`/start-project?product=${p.slug}`}>Enquire About This Product ↗</Link></div>
      </div>
    </section>
    <section className="section detail-overview-section">
      <div className="container detail-overview">
        <div className="section-head"><span className="eyebrow">PRODUCT OVERVIEW</span><h2>A business platform designed around practical ownership.</h2><p>{p.description}</p></div>
        <div className="detail-overview-grid">
          <article className="detail-overview-card detail-overview-card-primary"><span className="detail-overview-number">01</span><h3>Core functionality</h3><p>Bring the essential workflows and capabilities into a product scope aligned with your operating model.</p></article>
          <article className="detail-overview-card"><span className="detail-overview-number">02</span><h3>Deployment control</h3><p>Plan the hosting environment, access, data responsibilities and handover requirements before launch.</p></article>
          <article className="detail-overview-card"><span className="detail-overview-number">03</span><h3>Ongoing confidence</h3><p>Understand maintenance coverage, support responsibilities and the process for future enhancements.</p></article>
        </div>
      </div>
    </section>
    <section className="section detail-feature-section">
      <div className="container">
        <div className="section-head"><span className="eyebrow">PRODUCT CAPABILITIES</span><h2>What the platform brings together.</h2><p>Review the key features included in the product's current scope.</p></div>
        <div className="detail-feature-grid">{p.features.map((feature,i)=><article className="detail-feature-card" key={feature}><span className="detail-feature-icon">{["◎","↗","◇","⌘","◫","✳"][i%6]}</span><span className="detail-feature-index">CAPABILITY {String(i+1).padStart(2,"0")}</span><h3>{feature}</h3><p>Designed to support this part of the workflow as part of the agreed product implementation and configuration.</p></article>)}</div>
      </div>
    </section>
    <section className="detail-guide-intro section-muted">
      <div className="container"><span className="eyebrow">PRODUCT IMPLEMENTATION GUIDE</span><h2>Understand the product before you invest.</h2><p>Explore product fit, implementation, data ownership, security, maintenance and total cost considerations.</p></div>
    </section>
    <DetailSectionRenderer sections={sections} items={p.features} eyebrow="PRODUCT IMPLEMENTATION" kind="product"/>
    <section className="section detail-pricing-section">
      <div className="container">
        <div className="detail-pricing-card">
          <div><span className="eyebrow">PRICING & SCOPE</span><h2>Know what is included.</h2><p>{p.note}</p><p>GST is additional. Third-party, infrastructure, device, bank or service-provider charges are subject to the agreed scope and relevant provider terms.</p></div>
          <div className="detail-pricing-side"><span>ONE-TIME WEBHOOD SOFTWARE PRICE</span><strong>{p.price}</strong><small>{p.priceNote} · GST extra</small><div className="detail-inclusion-list"><span>✓ One year maintenance included</span><span>✓ Own-server deployment</span><span>✓ Scope confirmed in writing</span></div><Link className="btn btn-primary" href={`/start-project?product=${p.slug}`}>Enquire Now ↗</Link></div>
        </div>
      </div>
    </section>
    <section className="section section-muted"><div className="container"><div className="detail-cta-panel"><div><span className="eyebrow">READY TO EXPLORE THIS PRODUCT?</span><h2>Let's see how it fits your business.</h2><p>Share your requirements and we'll help clarify scope, implementation and the next steps.</p></div><Link className="btn btn-primary" href={`/start-project?product=${p.slug}`}>Start an Enquiry ↗</Link></div></div></section>
  </>;
}
