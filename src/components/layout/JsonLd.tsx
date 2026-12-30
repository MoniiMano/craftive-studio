import { SITE_CONFIG } from "@/lib/constants";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.siteUrl}/#founder`,
        name: SITE_CONFIG.founderName,
        jobTitle: SITE_CONFIG.roleTitle,
        email: `mailto:${SITE_CONFIG.email}`,
        url: SITE_CONFIG.siteUrl,
        sameAs: SITE_CONFIG.social.map((item) => item.href),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_CONFIG.siteUrl}/#business`,
        name: SITE_CONFIG.brandName,
        description: SITE_CONFIG.tagline,
        url: SITE_CONFIG.siteUrl,
        email: SITE_CONFIG.email,
        founder: {
          "@id": `${SITE_CONFIG.siteUrl}/#founder`,
        },
        serviceType: [
          "Business & Brand Websites",
          "Custom Web Applications & SaaS Dashboards",
          "Website Redesigns & Speed Upgrades",
          "AI-Integrated Web Products",
          "Technical Direction & Launch Checks",
        ],
        areaServed: "Worldwide",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
