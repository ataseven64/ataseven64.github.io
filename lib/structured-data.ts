import { site } from "@/content/site";

// Schema.org data that tells Google this site is the official home page of
// one person, and which other profiles belong to the same person. This is
// what Google uses to connect searches for your name to this site.
export function personJsonLd() {
  const sameAs = [site.linkedin, site.github, "https://burakataseven.com/products/seom/"].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        url: `${site.url}/`,
        image: `${site.url}${site.headshot}`,
        jobTitle: "Business Analytics & AI Product Builder",
        description: site.description,
        address: { "@type": "PostalAddress", addressLocality: "Boston", addressRegion: "MA", addressCountry: "US" },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Boston University Questrom School of Business" },
          { "@type": "CollegeOrUniversity", name: "Sabancı University" },
        ],
        worksFor: { "@type": "Organization", name: "SEOM", url: "https://burakataseven.com/products/seom/" },
        knowsAbout: ["Business analytics", "Machine learning", "Data science", "SQL", "Python", "PySpark", "AI agents", "LLM evaluation", "SEO"],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        publisher: { "@id": `${site.url}/#person` },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: `${site.url}/`,
        name: `${site.name} · ${site.role}`,
        mainEntity: { "@id": `${site.url}/#person` },
        isPartOf: { "@id": `${site.url}/#website` },
      },
    ],
  };
}

// Schema.org data for a project page: what the project is, who made it, and
// where it sits in the site (breadcrumbs shown in Google results).
export function projectJsonLd(slug: string, title: string, description: string) {
  const url = `${site.url}/work/${slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: title,
        description,
        url,
        image: `${site.url}/og.png`,
        inLanguage: "en-US",
        author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: `${site.url}/` },
        isPartOf: { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/#work` },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };
}
