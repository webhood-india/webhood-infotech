# Webhood Infotech — Next.js Website

A Next.js App Router migration of the Webhood Infotech website. The project keeps the existing light, clean visual language, typography direction, blue/purple accents and reusable image assets while replacing the static multi-page HTML structure with a maintainable Next.js application.

## Stack
- Next.js App Router + TypeScript
- React
- Nodemailer with Gmail / Google Workspace SMTP
- JSON-file blog content (no MongoDB)
- Vercel deployment ready

## Local setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Fill in the SMTP settings (see below).
5. Run `npm run dev`.
6. Run `npm run typecheck` and `npm run build`.\n7. Open http://localhost:3000.

## SMTP configuration
Email is sent directly over SMTP using Nodemailer. No email API provider is used.

Recommended Gmail / Google Workspace settings:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=hello@webhoodinfotech.com
SMTP_PASS=YOUR_GMAIL_APP_PASSWORD
SMTP_FROM=hello@webhoodinfotech.com
ADMIN_EMAIL=crm@webhoodinfotech.com
```

Create a Google App Password for the mailbox used as `SMTP_USER`. App Passwords require two-step verification and may be unavailable on some Workspace/admin configurations. Do not share the password in chat, commit it to Git, or put it in source code.

If your SMTP mailbox is not a Google Workspace / Gmail mailbox, use the SMTP hostname and port supplied by your mail host. The `SMTP_FROM` address should be authorized by that SMTP account.

For Vercel: Project → Settings → Environment Variables. Add all SMTP variables to Production (and Preview if needed), then redeploy. Do not upload `.env.local`.

## Enquiry behaviour
- Start a Project sends a sales lead notification to `crm@webhoodinfotech.com` and a confirmation email to the visitor.
- Contact Us sends a general contact notification (explicitly marked as not a sales lead) to `crm@webhoodinfotech.com` and a confirmation email to the visitor.
- If SMTP is not configured or delivery fails, the form displays an error rather than a false success.
- Enquiries are emailed only; there is no database or persistent lead storage.
- A basic honeypot and server-side validation are included. Add a production rate-limiting layer / CAPTCHA before high-volume public campaigns.

## Blog content
Add one JSON file per article under:
`content/blog/posts/`

Each file supports:
- `title`
- `description`
- `slug`
- `thumbnail`
- `category`
- `author`
- `publishedAt`
- `readingTime`
- `seoTitle`
- `seoDescription`
- `content` (Markdown text)

Place blog thumbnails under `public/assets/images/blogs/` or reuse an existing public asset path. Blog pages are statically generated at build time. No MongoDB is required.

## Main routes
- `/`
- `/about`
- `/services` and `/services/[slug]`
- `/products` and `/products/[slug]`
- `/insights` and `/insights/[slug]`
- `/faq`
- `/help-center`
- `/start-project`
- `/contact-us`
- `/legal/[slug]`

The previous work pages redirect to `/`. The previous Book a Call page redirects to `/start-project`.

## Deployment
1. Push this project to a Git repository.
2. Import the repository into Vercel.
3. Add the SMTP environment variables.
4. Deploy. Vercel detects Next.js automatically.

## Important business copy notes
- Product prices are shown exclusive of GST.
- Payment Gateway's 0% claim refers only to Webhood's platform fee; bank/acquiring/network/third-party transaction charges may apply.
- Attendance Management System ₹2,25,000 covers IoT device design and circuit development plus software development; physical device purchase is additional.
- E-Store's ₹9,90,000 starting price includes one year of maintenance as confirmed for this website release.
- Final project scope and third-party costs must be confirmed in the written proposal.

## Validation status
The TypeScript/TSX source passed a syntax transpilation check during packaging. A full Next.js production build and SMTP delivery test still need to be run after dependencies are installed and your SMTP credentials are configured. The packaging environment could not complete `npm install` because the dependency installation timed out.

## Revision 02 — content and layout updates
- Header and top banner content now sit within consistent desktop gutters.
- Homepage hero is text-led; the right-side illustration and card have been removed.
- Homepage and About page have expanded editorial sections; About includes a founder portrait placeholder and founder note.
- Service and product detail pages now use long-form structured content sections.
- FAQ expanded to 57 questions and answers.
- Insight thumbnails are clickable links to their article pages.
- Help Center cards are centered as a pair.
- Start a Project step 2 description is optional, with no character-count validation in the browser or API.
- Existing services, product cards, contact form, and the six-step enquiry flow are retained.

## Revision 02 validation
- TypeScript/TSX syntax transpilation: passed.
- JSON source parsing: checked during packaging.
- Content volume checks: homepage approximately 1,100 words; About approximately 1,180 words; service detail pages approximately 1,760–1,960 words; product detail pages approximately 1,920–2,175 words. Counts include page headings, feature lists and structured content.
- FAQ count: 57.
- A full Next.js production build and browser/SMTP end-to-end test could not be run in this environment because package installation did not complete. Please run `npm install` and `npm run build` locally before deployment.


## Revision 03
See `REVISION-03-QA.md` for the centered homepage hero and structured service/product detail page updates.


## Programmatic SEO Phase 01
- 21 target markets and 32 target industries.
- 6 services and 5 products.
- 7,975 potential country, industry and combined offering landing pages.
- On-demand rendering with 24-hour revalidation; pages are not all pre-rendered during build.
- Per-page metadata, keywords, canonical URLs, Open Graph metadata and JSON-LD.
- Next.js generated `/sitemap.xml` and `/robots.txt`, plus static `/llms.txt`.
- Country/industry context is captured in project enquiries from programmatic landing-page CTAs.
- See `SEO-PHASE-01-REPORT.md` for route inventory, market rationale, content safeguards and research references.

- Programmatic SEO landing-page content audit: 7,975 combinations checked; 1,553–1,715 words per page; meta descriptions 135–160 characters.
- Programmatic landing CTAs preselect the requested service/product and pass market/industry context into the project enquiry email.
