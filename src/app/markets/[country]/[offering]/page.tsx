import type {Metadata} from "next";
import {notFound} from "next/navigation";
import ProgrammaticLanding from "@/components/ProgrammaticLanding";
import {getMarket,getOffering,getSeoTitle,getSeoDescription,getSeoKeywords,getPagePath} from "@/lib/programmatic-seo";
export const dynamicParams=true;
export const revalidate=86400;
export async function generateMetadata({params}:{params:Promise<{country:string;offering:string}>}):Promise<Metadata>{
 const {country,offering}=await params;const market=getMarket(country),item=getOffering(offering);if(!market||!item)return {};
 const ctx={market,offering:item};
 return {title:getSeoTitle(ctx),description:getSeoDescription(ctx),keywords:getSeoKeywords(ctx),alternates:{canonical:`https://webhoodinfotech.com${getPagePath(ctx)}`},openGraph:{type:"website",title:getSeoTitle(ctx),description:getSeoDescription(ctx),url:`https://webhoodinfotech.com${getPagePath(ctx)}`},robots:{index:true,follow:true}};
}
export default async function MarketOfferingPage({params}:{params:Promise<{country:string;offering:string}>}){
 const {country,offering}=await params;const market=getMarket(country),item=getOffering(offering);if(!market||!item)notFound();
 return <ProgrammaticLanding context={{market,offering:item}}/>;
}
