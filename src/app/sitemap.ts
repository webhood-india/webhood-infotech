import type {MetadataRoute} from "next";
import {services,products,legalPages} from "@/lib/data";
import {getAllPosts} from "@/lib/blogs";
import {markets,industries} from "@/lib/seo-market-data";
import {offerings} from "@/lib/programmatic-seo";

export const revalidate=3600;
const BASE="https://webhoodinfotech.com";
export default function sitemap():MetadataRoute.Sitemap{
 const now=new Date();
 const fixed=["","about","services","products","insights","faq","help-center","start-project","contact-us","markets","industries"].map(path=>({url:`${BASE}/${path}`,lastModified:now,changeFrequency:"weekly" as const,priority:path===""?1:.8}));
 const standard=[...services.map(x=>`services/${x.slug}`),...products.map(x=>`products/${x.slug}`),...legalPages.map(x=>`legal/${x.slug}`),...getAllPosts().map(x=>`insights/${x.slug}`)].map(path=>({url:`${BASE}/${path}`,lastModified:now,changeFrequency:"monthly" as const,priority:.7}));
 const marketHubs=markets.map(m=>({url:`${BASE}/markets/${m.slug}`,lastModified:now,changeFrequency:"monthly" as const,priority:.65}));
 const industryHubs=industries.map(i=>({url:`${BASE}/industries/${i.slug}`,lastModified:now,changeFrequency:"monthly" as const,priority:.65}));
 const marketPages=markets.flatMap(m=>offerings.map(o=>({url:`${BASE}/markets/${m.slug}/${o.slug}`,lastModified:now,changeFrequency:"monthly" as const,priority:o.kind==="service" ? 0.65 : 0.6})));
 const industryPages=industries.flatMap(i=>offerings.map(o=>({url:`${BASE}/industries/${i.slug}/${o.slug}`,lastModified:now,changeFrequency:"monthly" as const,priority:o.kind==="service" ? 0.65 : 0.6})));
 const combinedHubs=markets.flatMap(m=>industries.map(i=>({url:`${BASE}/markets/${m.slug}/industries/${i.slug}`,lastModified:now,changeFrequency:"monthly" as const,priority:.6})));
 const combinedPages=markets.flatMap(m=>industries.flatMap(i=>offerings.map(o=>({url:`${BASE}/markets/${m.slug}/industries/${i.slug}/${o.slug}`,lastModified:now,changeFrequency:"monthly" as const,priority:.55}))));
 return [...fixed,...standard,...marketHubs,...industryHubs,...combinedHubs,...marketPages,...industryPages,...combinedPages];
}
