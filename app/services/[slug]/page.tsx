import type { Metadata } from "next"
import { notFound } from "next/navigation"
import SideNav from "@/components/SideNav"
import ServiceDetailPage from "@/components/services/ServiceDetailPage"
import Footer from "@/components/Footer"
import { SERVICE_DETAILS, serviceBySlug, serviceHref } from "@/lib/services"
import { ldJson, serviceSchema } from "@/lib/serviceSchema"

type Props = { params: Promise<{ slug: string }> }

/** one page per service, built ahead of time; any other address is a 404 */
export function generateStaticParams() {
    return SERVICE_DETAILS.map((s) => ({ slug: s.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const s = serviceBySlug((await params).slug)
    if (!s) return {}
    const url = serviceHref(s.slug)
    return {
        alternates: { canonical: url },
        title: s.metaTitle,
        description: s.metaDescription,
        openGraph: { title: s.metaTitle, description: s.metaDescription, url, images: [{ url: s.image, alt: s.name }] },
        twitter: { title: s.metaTitle, description: s.metaDescription, images: [s.image] },
    }
}

export default async function Service({ params }: Props) {
    const s = serviceBySlug((await params).slug)
    if (!s) notFound()
    return (
        <>
            <SideNav />
            <ServiceDetailPage slug={s.slug} />
            <Footer />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(serviceSchema(s)) }} />
        </>
    )
}
