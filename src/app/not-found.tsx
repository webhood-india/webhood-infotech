import Link from "next/link";
export default function NotFound(){return <section className="page-hero"><div className="container"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>This page doesn't exist.</h1><p>The page may have moved or the link may be incorrect.</p><div style={{marginTop:25}}><Link className="btn btn-primary" href="/">Back to Home</Link></div></div></section>}
