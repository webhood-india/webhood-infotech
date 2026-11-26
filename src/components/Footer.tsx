import Link from "next/link";
import { legalPages, services } from "@/lib/data";
export default function Footer(){return <footer className="main-footer"><div className="container">
  <div className="footer-grid">
    <div className="footer-brand"><Link className="logo footer-logo" href="/"><span className="logo-icon">W</span><span>webhood<span className="logo-light">infotech</span></span></Link><p>We build technology that helps ambitious businesses operate, serve customers and grow with confidence.</p><div className="footer-statline"><strong>1,865+</strong> websites delivered <span>·</span> <strong>25+</strong> countries <span>·</span> <strong>6+</strong> years</div></div>
    <div className="footer-col"><h4>Explore</h4><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/products">Products</Link><Link href="/insights">Insights</Link><Link href="/industries">Industries</Link><Link href="/markets">Markets</Link><Link href="/faq">FAQ</Link><Link href="/help-center">Help Center</Link></div>
    <div className="footer-col"><h4>Services</h4>{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}</div>
    <div className="footer-col"><h4>Get in touch</h4><Link href="/start-project">Start a Project</Link><Link href="/contact-us">Contact Us</Link><a href="mailto:hello@webhoodinfotech.com">hello@webhoodinfotech.com</a><a href="tel:+919955753769">+91 99557 53769</a></div>
  </div>
  <div className="footer-legal"><div className="legal-links">{legalPages.map(p=><Link key={p.slug} href={`/legal/${p.slug}`}>{p.title}</Link>)}</div><div className="footer-bottom"><span>© {new Date().getFullYear()} Webhood Infotech. All rights reserved.</span><span className="status-indicator"><i/> Built for what’s next</span></div></div>
</div></footer>}
