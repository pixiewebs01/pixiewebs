/*
 * Structured data (schema.org JSON-LD) for the services pages, so search
 * engines and AI answer engines can read what each service is, who provides
 * it, where, and the common questions about it. Everything links back to the
 * business described on every page by components/StructuredData.tsx.
 */
import { AREA_SERVED, OVERVIEW_FAQS, SERVICE_DETAILS, serviceHref, type QA, type ServiceDetail } from "@/lib/services"
import { SITE_URL } from "@/lib/site"

const business = { "@id": `${SITE_URL}/#business` }
const website = { "@id": `${SITE_URL}/#website` }
const areaServed = AREA_SERVED.map((name) => ({ "@type": "Country", name }))

const faqPage = (url: string, faqs: QA[]) => ({
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
})

const breadcrumbs = (url: string, trail: { name: string; url: string }[]) => ({
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumbs`,
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: t.url })),
})

/** /services: the list of services, its questions and breadcrumbs */
export function overviewSchema() {
    const url = `${SITE_URL}/services`
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": url,
                url,
                name: "Services | Pixie Webs",
                isPartOf: website,
                about: business,
                mainEntity: { "@id": `${url}#list` },
                breadcrumb: { "@id": `${url}#breadcrumbs` },
            },
            {
                "@type": "ItemList",
                "@id": `${url}#list`,
                itemListElement: SERVICE_DETAILS.map((s, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    url: `${SITE_URL}${serviceHref(s.slug)}`,
                    name: s.name,
                })),
            },
            breadcrumbs(url, [
                { name: "Home", url: `${SITE_URL}/` },
                { name: "Services", url },
            ]),
            faqPage(url, OVERVIEW_FAQS),
        ],
    }
}

/** one service's page: the service, its questions and breadcrumbs */
export function serviceSchema(s: ServiceDetail) {
    const url = `${SITE_URL}${serviceHref(s.slug)}`
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": url,
                url,
                name: s.metaTitle,
                description: s.metaDescription,
                isPartOf: website,
                about: { "@id": `${url}#service` },
                breadcrumb: { "@id": `${url}#breadcrumbs` },
                primaryImageOfPage: `${SITE_URL}${s.image}`,
            },
            {
                "@type": "Service",
                "@id": `${url}#service`,
                name: s.name,
                serviceType: s.name,
                description: s.answer,
                url,
                image: `${SITE_URL}${s.image}`,
                provider: business,
                areaServed,
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: `${s.name}: what's included`,
                    itemListElement: s.included.map((it) => ({
                        "@type": "Offer",
                        itemOffered: { "@type": "Service", name: it.title, description: it.text },
                    })),
                },
            },
            breadcrumbs(url, [
                { name: "Home", url: `${SITE_URL}/` },
                { name: "Services", url: `${SITE_URL}/services` },
                { name: s.name, url },
            ]),
            faqPage(url, s.faqs),
        ],
    }
}

/** JSON-LD must be raw JSON in the page; "<" is escaped so the text can't close the tag */
export const ldJson = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c")
