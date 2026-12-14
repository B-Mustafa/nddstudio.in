import { organizationId, origin, pages, siteName } from "@/lib/site";

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

export function StudioData() {
  return <StructuredData data={{
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteName,
        alternateName: "NDD.Studio",
        url: `${origin}/`,
        logo: `${origin}/logo.png`,
        description: pages["/"].description,
        email: "hello@nddstudio.in",
        telephone: "+919106579181",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Godhra",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        sameAs: ["https://instagram.com/nddstudio.in"],
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: siteName,
        alternateName: "NDD.Studio",
        url: `${origin}/`,
        publisher: { "@id": organizationId },
      },
    ],
  }} />;
}
