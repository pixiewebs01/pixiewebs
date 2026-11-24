import { EMAIL, PHONES, SOCIALS } from "@/lib/contact"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"
import { AREA_SERVED, SERVICE_DETAILS, serviceHref } from "@/lib/services"

/**
 * Structured data (schema.org JSON-LD) on every page, so search engines know
 * who Pixie Webs is: a professional service in Kerala, India, its contact
 * details, social profiles and what it offers. This feeds Google's knowledge
 * panel and rich results.
 */
export default function StructuredData() {
    const org = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ProfessionalService",
                "@id": `${SITE_URL}/#business`,
                name: SITE_NAME,
                url: `${SITE_URL}/`,
                logo: `${SITE_URL}/icon.png`,
                image: `${SITE_URL}/opengraph-image.png`,
                description: SITE_DESCRIPTION,
                email: EMAIL,
                telephone: PHONES.map((p) => p.tel),
                address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
                areaServed: AREA_SERVED.map((name) => ({ "@type": "Country", name })),
                sameAs: SOCIALS.map((s) => s.href),
                contactPoint: PHONES.map((p) => ({
                    "@type": "ContactPoint",
                    telephone: p.tel,
                    email: EMAIL,
                    contactType: "sales",
                    availableLanguage: ["English", "Malayalam"],
                })),
                knowsAbout: [
                    "Web design",
                    "Website development",
                    "E-commerce development",
                    "ERP and CRM development",
                    "Mobile app development",
                    "UI/UX design",
                    "SEO",
                ],
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Services",
                    itemListElement: SERVICE_DETAILS.map((s) => ({
                        "@type": "Offer",
                        itemOffered: { "@type": "Service", "@id": `${SITE_URL}${serviceHref(s.slug)}#service`, name: s.name, url: `${SITE_URL}${serviceHref(s.slug)}` },
                    })),
                },
            },
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: `${SITE_URL}/`,
                name: SITE_NAME,
                publisher: { "@id": `${SITE_URL}/#business` },
                inLanguage: "en",
            },
        ],
    }
    return (
        <script
            type="application/ld+json"
            // JSON-LD must be raw JSON in the page; "<" is escaped so the text can't close the tag
            dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, "\\u003c") }}
        />
    )
}
