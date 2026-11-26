"use client";
import Link from "next/link";
import { useState } from "react";
const serviceLinks = [
  ["Website Development","/services/website-development"],["App Development","/services/app-development"],
  ["ERP Development","/services/erp-development"],["CRM Development","/services/crm-development"],
  ["E-commerce Development","/services/ecommerce-development"],["Technology Partnership","/services/technology-partnership"]
];
export default function Header() {
  const [open,setOpen] = useState(false);
  return <>
    <div className="top-banner"><div className="container banner-flex"><div className="banner-left"><span className="stars">★★★★★</span><span>Technology built for ambitious businesses</span></div><div className="banner-right"><span>Serving clients in 25+ countries</span><a href="mailto:hello@webhoodinfotech.com">hello@webhoodinfotech.com</a></div></div></div>
    <header className="main-header"><div className="container nav-flex">
      <Link className="logo" href="/"><span className="logo-icon">W</span><span>webhood<span className="logo-light">infotech</span></span></Link>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open ? "✕" : "☰"}</button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        <Link href="/" onClick={()=>setOpen(false)}>Home</Link><Link href="/about" onClick={()=>setOpen(false)}>About</Link>
        <div className="nav-dropdown-wrap"><Link href="/services">Services <span className="dropdown-arrow">⌄</span></Link><div className="dropdown-menu">{serviceLinks.map(([n,u])=><Link key={u} href={u}>{n}</Link>)}</div></div>
        <Link href="/products" onClick={()=>setOpen(false)}>Products</Link><Link href="/insights" onClick={()=>setOpen(false)}>Insights</Link><Link href="/faq" onClick={()=>setOpen(false)}>FAQ</Link><Link href="/help-center" onClick={()=>setOpen(false)}>Help Center</Link>
        <div className="mobile-actions"><Link className="btn btn-outline" href="/contact-us">Contact Us</Link><Link className="btn btn-primary" href="/start-project">Start a Project</Link></div>
      </nav>
      <div className="nav-actions"><Link className="btn-text" href="/contact-us">Contact Us</Link><Link className="btn btn-primary btn-small" href="/start-project">Start a Project <span>↗</span></Link></div>
    </div></header>
  </>;
}
