import type {Metadata} from "next";
import {notFound} from "next/navigation";
import ProgrammaticLanding from "@/components/ProgrammaticLanding";
import {getMarket,getIndustry,getOffering,getSeoTitle,getSeoDescription,getSeoKeywords,getPagePath} from "@/lib/programmatic-seo";
export const dynamicParams=true;
export const revalidate=86400;
export async function generateMetadata({params}:{params:Promise<{country:string;industry:string;offering:string}>}):Promise<Metadata>{
 const {country,industry,offering}=await params;const market=getMarket(country),sector=getIndustry(industry),item=getOffering(offering);if(!market||!sector||!item)return {};
 const ctx={market,industry:sector,offering:item};
 return {title:getSeoTitle(ctx),description:getSeoDescription(ctx),keywords:getSeoKeywords(ctx),alternates:{canonical:`https://webhoodinfotech.com${getPagePath(ctx)}`},openGraph:{type:"website",title:getSeoTitle(ctx),description:getSeoDescription(ctx),url:`https://webhoodinfotech.com${getPagePath(ctx)}`},robots:{index:true,follow:true}};
}
export default async function CombinedLandingPage({params}:{params:Promise<{country:string;industry:string;offering:string}>}){
 const {country,industry,offering}=await params;const market=getMarket(country),sector=getIndustry(industry),item=getOffering(offering);if(!market||!sector||!item)notFound();
 return <ProgrammaticLanding context={{market,industry:sector,offering:item}}/>;
}
