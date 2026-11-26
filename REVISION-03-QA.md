# Webhood Infotech — Revision 03 QA

## Revision 03 changes
- Homepage hero content, CTA buttons and milestone row are now horizontally centered.
- Service detail pages now use a centered hero, centered overview, three-card overview grid, structured capability cards, a five-step delivery framework and a dedicated CTA panel.
- Long-form service content is presented as section introductions, three visual cards per section, and a focus/checkpoint strip rather than consecutive article paragraphs.
- Product detail pages use the same centered alignment and structured section treatment, with a product capability grid, implementation cards, pricing/inclusion panel and CTA.
- Product prices, existing product data, service data and project enquiry links are preserved.
- Responsive layouts are included for tablet and mobile widths.

## Validation
- TypeScript/TSX syntax transpilation: passed.
- Existing service and product long-form content generators are retained.
- Existing content length remains approximately 1,500+ words per detail page (including headings, overview, feature lists and section content).
- Full Next.js production build and browser QA were not run because dependencies are not installed in this working environment. Run `npm install` and `npm run build` locally before deployment.
