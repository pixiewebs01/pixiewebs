import type { Metadata } from "next"
import SideNav from "@/components/SideNav"
import ServicesOverview from "@/components/services/ServicesOverview"
import Footer from "@/components/Footer"
import { ldJson, overviewSchema } from "@/lib/serviceSchema"

const title = "Services: Websites, E-Commerce, ERP & Apps in Kerala | Pixie Webs"
const description =
    "Website design, e-commerce stores, custom ERP & CRM, Android and iOS apps, and SEO & support, from Pixie Webs in Kerala, India, for businesses across India, Australia, the UAE and Saudi Arabia."

export const metadata: Metadata = {
    alternates: { canonical: "/services" },
    title,
    description,
    openGraph: { title, description, url: "/services" },
    twitter: { title, description },
}

export default function Services() {
    return (
        <>
            <SideNav />
            <ServicesOverview />
            <Footer />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(overviewSchema()) }} />
        </>
    )
}
