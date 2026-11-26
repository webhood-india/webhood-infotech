import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: "/pages/work.html", destination: "/", permanent: true },
      { source: "/pages/oldwork.html", destination: "/", permanent: true },
      { source: "/work", destination: "/", permanent: true },
      { source: "/selected-work", destination: "/", permanent: true },
      { source: "/book-call", destination: "/start-project", permanent: true },
      { source: "/pages/bookcall.html", destination: "/start-project", permanent: true },
      { source: "/pages/startproject.html", destination: "/start-project", permanent: true },
      { source: "/pages/contactus.html", destination: "/contact-us", permanent: true },
      { source: "/pages/about.html", destination: "/about", permanent: true },
      { source: "/pages/capabilities.html", destination: "/services", permanent: true },
      { source: "/pages/products.html", destination: "/products", permanent: true },
      { source: "/pages/insights.html", destination: "/insights", permanent: true },
      { source: "/pages/blogs.html", destination: "/insights", permanent: true },
      { source: "/pages/websitesolution.html", destination: "/services/website-development", permanent: true },
      { source: "/pages/erpsolution.html", destination: "/services/erp-development", permanent: true },
      { source: "/pages/techpartnership.html", destination: "/services/technology-partnership", permanent: true },
      { source: "/pages/pricing.html", destination: "/services", permanent: true },
      { source: "/pages/oldwebsitesolution.html", destination: "/services/website-development", permanent: true },
      { source: "/pages/infrastructure.html", destination: "/services", permanent: true },
      { source: "/pages/webhood-growth-engine.html", destination: "/services/technology-partnership", permanent: true },
      { source: "/pages/erp-blog.html", destination: "/insights/how-modern-erp-systems-transform-business-operations", permanent: true },
      { source: "/pages/crm-blog.html", destination: "/insights/building-a-custom-crm-that-fits-your-business", permanent: true },
      { source: "/pages/website-roi-blog.html", destination: "/insights/roi-of-high-performance-website-infrastructure", permanent: true },
      { source: "/pages/privacy-policy.html", destination: "/legal/privacy-policy", permanent: true },
      { source: "/pages/terms-and-conditions.html", destination: "/legal/terms-and-conditions", permanent: true },
      { source: "/pages/security-overview.html", destination: "/legal/security-overview", permanent: true },
      { source: "/pages/slaagreement.html", destination: "/legal/sla-agreement", permanent: true },
      { source: "/pages/aup.html", destination: "/legal/acceptable-use-policy", permanent: true },
      { source: "/pages/cookies.html", destination: "/legal/cookie-policy", permanent: true },
      { source: "/pages/refund.html", destination: "/legal/refund-and-cancellation", permanent: true },
      { source: "/pages/saas.html", destination: "/legal/saas-subscription-terms", permanent: true }
    ];
  }
};
export default nextConfig;
