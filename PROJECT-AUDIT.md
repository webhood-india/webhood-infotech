# Webhood Infotech Next.js rebuild — handover audit

## Included in this release
- Next.js App Router + TypeScript application structure.
- Homepage, About, Services hub, six service detail pages, Products hub, five product detail pages, Insights, JSON-driven blog detail pages, FAQ, Help Center, Start a Project and Contact Us.
- Eight legal pages migrated using the existing legal page text extracted from the supplied project.
- Original asset directory and original CSS files retained under `public/assets/`; shared global CSS is loaded as a baseline and the new shared stylesheet preserves the existing light, clean, blue-accented visual language.
- Multi-step project lead form and separate general contact form.
- Nodemailer SMTP delivery to `crm@webhoodinfotech.com` plus visitor acknowledgement.
- Sitemap, robots rules, metadata, Organization structured data and FAQ structured data.
- Legacy redirects for old portfolio URLs, Book a Call, and previous primary/legal page URLs.

## Important operational notes
- No database is used. Enquiries are delivered by email and are not persisted in an application database.
- SMTP must be configured before forms can send. See `.env.example` and `README.md`.
- Do not place a Gmail App Password in source code or send it in chat. Add it to `.env.local` locally and Vercel Environment Variables in deployment.
- The rate limit in the API route is process-local and best-effort; Vercel serverless instances do not share this in-memory counter. Consider adding a durable rate-limit store or CAPTCHA before high-volume public traffic.
- Email delivery was not live-tested because SMTP credentials were not provided.
- Country and industry SEO landing pages are intentionally not generated in this first release; the service/product route structure and content model are ready for that next phase.
- The JSON blog engine is implemented and seeded with three articles migrated from the supplied project's existing Insights topics. Add further JSON files under `content/blog/posts/`.
- The physical attendance device price is excluded from ₹2,25,000. GST is additional on listed product prices.
- Payment Gateway's 0% means zero Webhood platform fee only; bank/acquiring/network charges can apply.
- The package environment could not complete `npm install` because dependency installation timed out, so a full `next build` has not been verified here. TypeScript/TSX syntax transpilation and JSON parsing checks passed.
