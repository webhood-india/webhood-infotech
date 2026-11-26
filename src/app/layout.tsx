import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {organizationSchema} from "@/lib/site-schema";
export const metadata:Metadata={metadataBase:new URL("https://webhoodinfotech.com"),title:{default:"Webhood Infotech | Custom Software & Business Technology",template:"%s | Webhood Infotech"},description:"Webhood Infotech builds business websites, mobile apps, ERP, CRM and e-commerce platforms for ambitious businesses across India and global markets.",openGraph:{type:"website",siteName:"Webhood Infotech",title:"Webhood Infotech",description:"Technology built for ambitious businesses."},icons:{icon:"/favicon.svg"},robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="stylesheet" href="/assets/css/global-components.css"/></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationSchema)}}/><Header/><main>{children}</main><Footer/></body></html>}
