import fs from "node:fs";
import path from "node:path";
export type BlogPost={title:string;description:string;slug:string;thumbnail:string;category:string;author:string;publishedAt:string;readingTime:string;seoTitle:string;seoDescription:string;content:string};
const directory=path.join(process.cwd(),"content","blog","posts");
export function getAllPosts():BlogPost[]{if(!fs.existsSync(directory))return[];return fs.readdirSync(directory).filter(f=>f.endsWith(".json")).map(file=>JSON.parse(fs.readFileSync(path.join(directory,file),"utf8")) as BlogPost).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));}
export function getPost(slug:string){return getAllPosts().find(p=>p.slug===slug);}
export function renderMarkdownBlocks(markdown:string){return markdown.split(/\n\s*\n/).map((block,i)=>{const t=block.trim();if(!t)return null;if(t.startsWith("### "))return {type:"h3",text:t.slice(4),key:i};if(t.startsWith("## "))return {type:"h2",text:t.slice(3),key:i};if(t.startsWith("# "))return {type:"h1",text:t.slice(2),key:i};if(t.startsWith("- "))return {type:"li",text:t.split("\n").map(x=>x.replace(/^- /,"")).join(" · "),key:i};return {type:"p",text:t.replace(/\n/g," "),key:i};}).filter(Boolean) as {type:string;text:string;key:number}[];}
