import type {Metadata} from "next";
import {notFound} from "next/navigation";
import ProgrammaticLanding from "@/components/ProgrammaticLanding";
import {getIndustry,getOffering,getSeoTitle,getSeoDescription,getSeoKeywords,getPagePath} from "@/lib/programmatic-seo";
export const dynamicParams=true;
export const revalidate=86400;
export async function generateMetadata({params}:{params:Promise<{industry:string;offering:string}>}):Promise<Metadata>{
 const {industry,offering}=await params;const sector=getIndustry(industry),item=getOffering(offering);if(!sector||!item)return {};
 const ctx={industry:sector,offering:item};
 return {title:getSeoTitle(ctx),description:getSeoDescription(ctx),keywords:getSeoKeywords(ctx),alternates:{canonical:`https://webhoodinfotech.com${getPagePath(ctx)}`},openGraph:{type:"website",title:getSeoTitle(ctx),description:getSeoDescription(ctx),url:`https://webhoodinfotech.com${getPagePath(ctx)}`},robots:{index:true,follow:true}};
}
export default async function IndustryOfferingPage({params}:{params:Promise<{industry:string;offering:string}>}){
 const {industry,offering}=await params;const sector=getIndustry(industry),item=getOffering(offering);if(!sector||!item)notFound();
 return <ProgrammaticLanding context={{industry:sector,offering:item}}/>;
}
