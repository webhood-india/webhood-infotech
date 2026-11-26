import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
const clean = (v: unknown, max=4000) => String(v ?? "").trim().slice(0,max);
const recentRequests = new Map<string, number[]>();
function rateLimited(key:string){
 const now=Date.now(), windowMs=10*60*1000, max=6;
 const recent=(recentRequests.get(key)||[]).filter(t=>now-t<windowMs);
 if(recent.length>=max){recentRequests.set(key,recent);return true;}
 recent.push(now);recentRequests.set(key,recent);return false;
}
function escapeHtml(s:string){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c] as string));}

export async function POST(req:NextRequest){
 try{
  const origin=req.headers.get("origin");
  const host=req.headers.get("host");
  const allowed=(process.env.ALLOWED_ORIGINS||"").split(",").map(x=>x.trim()).filter(Boolean);
  if(origin && allowed.length && !allowed.includes(origin)) return NextResponse.json({error:"Request origin is not allowed."},{status:403});
  if(origin && host && !allowed.length){
   try{if(new URL(origin).host!==host)return NextResponse.json({error:"Invalid request origin."},{status:403});}
   catch{return NextResponse.json({error:"Invalid request origin."},{status:403});}
  }
  const ip=req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()||"unknown";
  if(rateLimited(ip))return NextResponse.json({error:"Too many submissions. Please wait a few minutes and try again."},{status:429});
  const body=await req.json();
  if(clean(body.website,300)) return NextResponse.json({ok:true});
  const type=body.type==="contact"?"contact":"lead";
  const name=clean(body.name,120), email=clean(body.email,200), phone=clean(body.phone,60);
  if(!name || !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({error:"Please provide a valid name and email address."},{status:400});
  if(type==="lead" && (!phone || !Array.isArray(body.needs) || !body.needs.length)) return NextResponse.json({error:"Please complete the required project details."},{status:400});
  if(type==="contact" && clean(body.message,4000).length<5) return NextResponse.json({error:"Please enter a message."},{status:400});
  const hostName=process.env.SMTP_HOST||"smtp.gmail.com";
  const port=Number(process.env.SMTP_PORT||465);
  const user=process.env.SMTP_USER;
  const pass=process.env.SMTP_PASS;
  const from=process.env.SMTP_FROM||user;
  const admin=process.env.ADMIN_EMAIL||"crm@webhoodinfotech.com";
  if(!user||!pass||!from||!admin) return NextResponse.json({error:"Email delivery is not configured yet. Please contact us directly at hello@webhoodinfotech.com."},{status:503});
  const transporter=nodemailer.createTransport({host:hostName,port,secure:process.env.SMTP_SECURE?process.env.SMTP_SECURE==="true":port===465,auth:{user,pass},tls:{minVersion:"TLSv1.2"}});
  const data=type==="lead"?[
   ["Enquiry type", "Project lead"],
   ["Requirement category", clean(body.kind,30)],
   ["Selected services / products", Array.isArray(body.needs)?body.needs.map((x:unknown)=>clean(x,120)).join(", "):""],
   ["Project description", String(body.details ?? "").trim()],
   ["Company", clean(body.company,200)],
   ["Business industry", clean(body.industry,160)],
   ["SEO target market", clean(body.targetMarket,100)],
   ["SEO target industry", clean(body.targetIndustry,120)],
   ["Website", clean(body.website2,300)],
   ["Budget", clean(body.budget,100)],
   ["Timeline", clean(body.timeline,100)],
   ["Name",name],["Email",email],["Phone",phone],["Country",clean(body.country,100)]
  ]:[
   ["Enquiry type","General contact (not a sales lead)"],["Name",name],["Email",email],["Phone",phone],["Subject",clean(body.subject,200)],["Message",clean(body.message)]
  ];
  const rows=data.map(([k,v])=>`<tr><td style="padding:10px;border-bottom:1px solid #e5e7eb;color:#64748b;width:190px">${escapeHtml(k)}</td><td style="padding:10px;border-bottom:1px solid #e5e7eb;color:#0f172a;white-space:pre-wrap">${escapeHtml(v||"—")}</td></tr>`).join("");
  const label=type==="lead"?"New project enquiry":"New contact message";
  const adminHtml=`<div style="font-family:Arial,sans-serif;max-width:760px;margin:auto;color:#0f172a"><h2>${label}</h2><p>A new ${type==="lead"?"project lead":"general contact message"} was submitted on the Webhood Infotech website.</p><table style="border-collapse:collapse;width:100%">${rows}</table></div>`;
  const customerHtml=`<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#0f172a;line-height:1.6"><h2>Thank you for contacting Webhood Infotech.</h2><p>Hi ${escapeHtml(name)},</p><p>${type==="lead"?"We have received your project enquiry and our team will review the details. We will get back to you using the contact information you provided.":"We have received your message. Our team will review it and get back to you."}</p><p>Regards,<br/>Webhood Infotech<br/><a href="mailto:hello@webhoodinfotech.com">hello@webhoodinfotech.com</a></p></div>`;
  await transporter.sendMail({from:`Webhood Infotech <${from}>`,to:admin,replyTo:email,subject:`[Webhood ${type==="lead"?"Project Lead":"Contact"}] ${name}`,html:adminHtml,text:data.map(([k,v])=>`${k}: ${v}`).join("\n")});
  await transporter.sendMail({from:`Webhood Infotech <${from}>`,to:email,replyTo:from,subject:"We received your message | Webhood Infotech",html:customerHtml,text:`Hi ${name},\n\nWe received your ${type==="lead"?"project enquiry":"message"} and our team will get back to you.\n\nWebhood Infotech`});
  return NextResponse.json({ok:true});
 }catch(err){
  console.error("Enquiry email delivery failed:",err);
  return NextResponse.json({error:"We couldn't send your message right now. Please try again in a moment or email hello@webhoodinfotech.com."},{status:502});
 }
}
