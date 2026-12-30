/*
 * The services, in one place: the /services overview and each service's own
 * page (/services/<slug>) are built from this list, along with their search
 * titles, structured data and the sitemap.
 *
 * Writing notes, for search engines and AI answer engines alike:
 * - `answer` sits right under each page's heading. It should answer "what is
 *   this and who does it" on its own, in two or three plain sentences.
 * - FAQs are real questions people ask. Each answer should make sense read
 *   alone, since it may be quoted without the rest of the page.
 * - No prices on the site (by choice). Timelines are only stated where Pixie
 *   Webs has a standard one (websites: 2 to 4 weeks).
 */

export type QA = { q: string; a: string }

export type ServiceDetail = {
    slug: string
    /** the full name, as on the home page */
    name: string
    /** a short label for small places (breadcrumbs, chips) */
    short: string
    /** the page heading: white first line, silver second line */
    title: [string, string]
    /** the title in search results and link previews */
    metaTitle: string
    metaDescription: string
    image: string
    /** where the photo's subject sits, as a fraction of its width */
    focus: number
    /** one or two lines for the overview's list */
    summary: string
    /** the direct answer under the heading */
    answer: string
    /** the "at a glance" facts */
    facts: { label: string; value: string }[]
    included: { title: string; text: string }[]
    stack: { title: string; text: string; items: string[] }
    process: { title: string; text: string }[]
    /** projects from lib/works.ts, by slug */
    works: string[]
    /** a testimonial from lib/testimonials.ts, by client name */
    testimonial?: string
    faqs: QA[]
    /** other services to point to, by slug */
    related: string[]
}

/** where Pixie Webs has clients, for copy and structured data */
export const REGIONS = ["India", "the UAE", "Saudi Arabia", "Oman", "the UK", "Australia"]
export const AREA_SERVED = ["India", "United Arab Emirates", "Saudi Arabia", "Oman", "United Kingdom", "Australia"]

const CLIENTS_IN = "India, UAE, Saudi Arabia, Oman, UK & Australia"

export const SERVICE_DETAILS: ServiceDetail[] = [
    // ── websites ──
    {
        slug: "web-development",
        name: "Web Design & Development",
        short: "Websites",
        title: ["Website design &", "development in Kerala."],
        metaTitle: "Website Design & Development Company in Kerala | Pixie Webs",
        metaDescription:
            "Custom, fast, mobile-friendly websites designed and built by Pixie Webs in Kerala, India. Most business websites go live in 2 to 4 weeks, for clients across India, the UAE, Saudi Arabia, Oman, the UK and Australia.",
        image: "/services/website.webp",
        focus: 0.53,
        summary: "Custom websites that load fast, work on every screen and turn visitors into enquiries.",
        answer: "Pixie Webs designs and builds custom websites for businesses in Kerala and around the world. Every site is made around your brand and your customers, works on every screen, loads fast and is ready for Google from day one. Most business websites go live in 2 to 4 weeks.",
        facts: [
            { label: "Timeline", value: "2 to 4 weeks for most business websites" },
            { label: "Built with", value: "Whichever stack suits your project" },
            { label: "Best for", value: "Businesses, brands, startups and professionals" },
            { label: "Clients in", value: CLIENTS_IN },
        ],
        included: [
            { title: "Custom design", text: "Layouts designed around your brand and your customers, never a template with your logo dropped in." },
            { title: "Works on every screen", text: "Built and tested for phones, tablets, laptops and large screens, across the major browsers." },
            { title: "Fast loading", text: "Optimised images and clean code, so pages open quickly even on mobile data." },
            { title: "Ready for Google", text: "Proper headings, page titles, descriptions, a sitemap and structured data, so search engines understand every page." },
            { title: "Easy to update", text: "If you want it, an editor your team can use to change text, images and posts without touching code." },
            { title: "Enquiries built in", text: "Contact forms, WhatsApp, maps, bookings and analytics, connected and tested before launch." },
        ],
        stack: {
            title: "Built on whatever suits you",
            text: "We don't push one platform. We build on any stack, and choose based on your goals, your budget and who will look after the site: a content system your team can edit, a modern framework for speed, or a fully custom build.",
            items: ["WordPress", "Next.js", "React", "Webflow", "Laravel", "Fully custom"],
        },
        process: [
            { title: "Discover", text: "We learn about your business, your customers and the pages you need, and agree on the scope and timeline." },
            { title: "Design", text: "We design the key pages around your brand, share them early and refine them with your feedback." },
            { title: "Build", text: "We build the site, add your content and connect forms, WhatsApp, analytics and anything else it needs." },
            { title: "Test & launch", text: "We test on real phones and browsers, check speed and SEO, then take the site live with you." },
            { title: "Support", text: "We stay on hand for updates, fixes and new pages, and can grow your traffic with SEO." },
        ],
        works: ["rogue-ninja", "vesper", "sri-sai", "trishika", "kerala-mist", "zenvitaa"],
        testimonial: "Abhijith Krishnan",
        faqs: [
            {
                q: "How long does it take to build a website?",
                a: "Most business websites built by Pixie Webs go live in 2 to 4 weeks. A small site with a handful of pages can be quicker, while larger sites with many pages, several languages or custom features take longer. We confirm the timeline with you before any work starts.",
            },
            {
                q: "How much does a website cost?",
                a: "It depends on the number of pages, the design and the features you need, so every website is quoted on its own scope. After a short call we share a clear, itemised quote, so you know the full cost before we begin.",
            },
            {
                q: "Which platform will my website be built on?",
                a: "Whichever suits you best. Pixie Webs builds on any stack, from WordPress and Webflow to modern frameworks like Next.js and fully custom code. We recommend one based on your goals, budget and who will manage the site.",
            },
            {
                q: "Do you build websites for businesses outside Kerala?",
                a: "Yes. Pixie Webs is based in Kerala and has built websites for businesses across India, the UAE, Saudi Arabia, Oman, the UK and Australia. We work remotely with calls, shared previews and regular updates, so location is never a barrier.",
            },
            {
                q: "Will my website rank on Google?",
                a: "Every website launches ready for search: fast, mobile-friendly, with proper titles, descriptions, headings, a sitemap and structured data. Ranking for competitive searches takes ongoing work, which our Digital Growth & Support service covers.",
            },
            {
                q: "Can you redesign my existing website?",
                a: "Yes. We can refresh the design of your current site or rebuild it on a modern stack, keeping your content and, where possible, your search rankings, while making it faster and easier to use.",
            },
        ],
        related: ["ecommerce-development", "digital-growth-support"],
    },

    // ── e-commerce ──
    {
        slug: "ecommerce-development",
        name: "E-Commerce Solutions",
        short: "E-Commerce",
        title: ["E-commerce website", "development in Kerala."],
        metaTitle: "E-Commerce Website Development in Kerala | Pixie Webs",
        metaDescription:
            "Online stores built to sell, by Pixie Webs in Kerala: product catalogues, secure payments, shipping and inventory, on Shopify, WooCommerce or fully custom, for brands in India, the UAE, Saudi Arabia, Oman, the UK and Australia.",
        image: "/services/ecommerce.webp",
        focus: 0.52,
        summary: "Online stores with smooth checkout, secure payments and an easy dashboard for orders and stock.",
        answer: "Pixie Webs builds online stores that make buying easy: fast product pages, a smooth checkout, secure payments and a dashboard to manage orders and stock. We build on Shopify, WooCommerce or fully custom, whichever fits your products and your plans.",
        facts: [
            { label: "Platforms", value: "Shopify, WooCommerce, custom and more" },
            { label: "Timeline", value: "Agreed after scoping, based on your catalogue and features" },
            { label: "Best for", value: "D2C brands, retailers, exporters and B2B suppliers" },
            { label: "Clients in", value: CLIENTS_IN },
        ],
        included: [
            { title: "Store design", text: "A store that looks like your brand and makes products easy to find, compare and buy." },
            { title: "Product catalogue", text: "Categories, variants like size and colour, filters, search and rich product pages." },
            { title: "Secure payments", text: "UPI, cards, net banking and wallets in India, and international gateways for customers abroad." },
            { title: "Shipping & tax", text: "Shipping zones and rates, courier integrations, order tracking and GST-ready invoices." },
            { title: "Orders & stock", text: "A dashboard for products, orders, customers and stock levels, with training for your team." },
            { title: "Ready to market", text: "Search-friendly product pages, analytics, WhatsApp and product feeds for Google and Meta." },
        ],
        stack: {
            title: "The right platform for your products",
            text: "We build stores on any platform. Shopify suits brands that want a fully hosted store with little upkeep, WooCommerce suits businesses that want full control, and a custom build suits complex catalogues, B2B pricing or a checkout no platform can do.",
            items: ["Shopify", "WooCommerce", "Custom e-commerce", "Headless commerce", "Payment gateways", "Courier integrations"],
        },
        process: [
            { title: "Plan the store", text: "We map your products, customers, payments and shipping, and recommend the platform that fits." },
            { title: "Design", text: "We design the home, category, product and checkout pages around how your customers shop." },
            { title: "Build & connect", text: "We build the store and connect payments, shipping, taxes, analytics and WhatsApp." },
            { title: "Products & testing", text: "We load your products, place test orders end to end and check every screen size." },
            { title: "Launch & grow", text: "We go live, train your team on the dashboard and help you grow sales with SEO and marketing." },
        ],
        works: ["boss-perfumes", "moven", "lakaffy", "velastia", "atl", "guardexo"],
        testimonial: "Basim Rasheed",
        faqs: [
            {
                q: "Shopify or WooCommerce: which is better for my store?",
                a: "Shopify suits brands that want a fully hosted store with little technical upkeep. WooCommerce suits businesses that want full control over their store and hosting. A custom build suits complex catalogues, B2B pricing or unusual checkout flows. Pixie Webs recommends one after understanding your products and plans.",
            },
            {
                q: "Which payment methods can my store accept?",
                a: "In India, stores can accept UPI, credit and debit cards, net banking and wallets through gateways such as Razorpay. For customers abroad we can add international gateways such as Stripe or PayPal, depending on where you sell.",
            },
            {
                q: "Can my store sell to customers in other countries?",
                a: "Yes. Stores can show several currencies, take international payments and set shipping zones and rates by country. Pixie Webs has built for brands selling across India, the UAE, Saudi Arabia, Oman, the UK and Australia.",
            },
            {
                q: "Can I manage products, orders and stock myself?",
                a: "Yes. You get a dashboard to add and edit products, track orders and customers and keep stock up to date, and we train your team to use it before launch.",
            },
            {
                q: "Can you connect my store to courier and shipping services?",
                a: "Yes. We can connect your store to courier and shipping platforms for live rates, labels and order tracking, and send customers updates by email or WhatsApp.",
            },
            {
                q: "Can you move my existing store to a new platform?",
                a: "Yes. We can migrate your products, customers and order history where the platforms allow it, and set up redirects so you keep your search traffic.",
            },
        ],
        related: ["web-development", "digital-growth-support"],
    },

    // ── ERP & CRM ──
    {
        slug: "erp-crm-development",
        name: "ERP & CRM Solutions",
        short: "ERP & CRM",
        title: ["Custom ERP & CRM", "development in Kerala."],
        metaTitle: "Custom ERP & CRM Software Development in Kerala | Pixie Webs",
        metaDescription:
            "Custom ERP and CRM systems built around how your business works: inventory, billing, HR, sales and reports in one place. Custom-built or on Odoo, by Pixie Webs in Kerala, India.",
        image: "/services/erp.webp",
        focus: 0.58,
        summary: "Business systems built around how your team works: operations, billing, customers and reports in one place.",
        answer: "Pixie Webs builds ERP and CRM systems around the way your business already works. Most of our systems are custom-built, so you get exactly the modules you need, and we also set up and customise Odoo when a ready platform is the better fit. Your team gets one place for operations, customers, billing and reports.",
        facts: [
            { label: "Approach", value: "Custom-built, or Odoo when it fits better" },
            { label: "Timeline", value: "Planned in phases after a discovery session" },
            { label: "Best for", value: "Clinics, workshops, restaurants, traders and growing teams" },
            { label: "Clients in", value: CLIENTS_IN },
        ],
        included: [
            { title: "Operations & inventory", text: "Stock, purchases, job cards, appointments or projects, modelled on how your team works today." },
            { title: "Billing & accounts", text: "GST-ready invoices, payments, expenses and outstanding balances, always up to date." },
            { title: "Sales & CRM", text: "Leads, follow-ups, quotations and a full history for every customer, so nothing slips." },
            { title: "HR & attendance", text: "Employees, departments, attendance, leave and documents, with approvals built in." },
            { title: "Dashboards & reports", text: "Live numbers for owners and managers, and reports you can filter and export." },
            { title: "Automation & integrations", text: "Reminders and alerts by WhatsApp or email, plus links to payment gateways and accounting software." },
        ],
        stack: {
            title: "Custom-built, or Odoo when it fits",
            text: "Most of the systems we build are custom software, made for one business and how it works, with nothing it doesn't need. When a ready-made platform is the better choice, we set up and customise Odoo instead. Either way, it runs in the browser on any device.",
            items: ["Custom web apps", "Odoo", "Role-based access", "Cloud hosting", "Works on phones", "API integrations"],
        },
        process: [
            { title: "Discover", text: "We sit with your team to understand how work flows today and where time and money are lost." },
            { title: "Plan the modules", text: "We map the modules, users and reports you need, and split the work into clear phases." },
            { title: "Build in phases", text: "Core modules come first, so your team starts using the system sooner, then we add the rest." },
            { title: "Move data & train", text: "We bring over your existing data and train each team on the parts they use." },
            { title: "Support & extend", text: "We keep the system running smoothly and add features as your business grows." },
        ],
        works: ["radwa", "smilecare", "pitstop", "billing-suite", "arabian-mandhi"],
        faqs: [
            {
                q: "Should I choose a custom ERP or Odoo?",
                a: "A custom ERP fits your processes exactly and includes only what you need, which suits businesses with their own way of working. Odoo is a ready platform with many standard modules, which can be quicker to start with when your processes are standard. Pixie Webs builds both and recommends one after understanding how your business runs.",
            },
            {
                q: "What can an ERP system include?",
                a: "An ERP can bring together inventory, purchasing, sales, billing, accounts, HR, attendance, projects and reporting. A custom ERP from Pixie Webs includes only the modules your business needs, and more can be added later.",
            },
            {
                q: "How long does it take to build a custom ERP?",
                a: "It depends on the number of modules and how complex your processes are. We usually launch the core modules first and add the rest in phases, so your team starts using the system sooner. The timeline is agreed after a discovery session.",
            },
            {
                q: "Can our team use the system on their phones?",
                a: "Yes. The systems run in the browser on desktops, tablets and phones, and can come with a companion mobile app if your team works in the field.",
            },
            {
                q: "Can you move our existing data into the new system?",
                a: "Yes. We can import your data from spreadsheets or your current software, cleaned up and matched to the new system, so your team starts with everything in place.",
            },
            {
                q: "Is our business data secure?",
                a: "Yes. Each user only sees what their role allows, connections are encrypted, and data is backed up regularly on reliable cloud hosting.",
            },
        ],
        related: ["mobile-app-development", "web-development"],
    },

    // ── mobile apps ──
    {
        slug: "mobile-app-development",
        name: "Mobile App Development",
        short: "Mobile Apps",
        title: ["Mobile app", "development in Kerala."],
        metaTitle: "Mobile App Development Company in Kerala | Android & iOS | Pixie Webs",
        metaDescription:
            "Android and iOS apps designed and built by Pixie Webs in Kerala: cross-platform or native, connected to your website or business system, and published to the App Store and Google Play.",
        image: "/services/apps.webp",
        focus: 0.525,
        summary: "Android and iOS apps, cross-platform or native, from first idea to launch on the stores.",
        answer: "Pixie Webs designs and builds mobile apps for Android and iOS. We work with any technology, cross-platform or native, and choose based on your features, budget and timeline. We take care of everything from design to launch on the App Store and Google Play, and keep the app up to date afterwards.",
        facts: [
            { label: "Platforms", value: "Android, iOS, or both from one codebase" },
            { label: "Built with", value: "Flutter, React Native, native and more" },
            { label: "Best for", value: "Customer apps, booking and ordering, staff and field apps" },
            { label: "Clients in", value: CLIENTS_IN },
        ],
        included: [
            { title: "App design", text: "Screens and flows designed around your users, simple to learn and quick to use." },
            { title: "Android & iOS", text: "Native apps, or one cross-platform codebase that runs on both, whichever fits your goals." },
            { title: "Backend & admin panel", text: "The server, database and an admin panel to manage users, content and orders." },
            { title: "Payments, maps & alerts", text: "In-app payments, maps and location, push notifications, logins and more." },
            { title: "Store launch", text: "Listings, screenshots and submission to the App Store and Google Play, handled for you." },
            { title: "Updates & support", text: "Updates for new Android and iOS versions, fixes and new features after launch." },
        ],
        stack: {
            title: "Any technology, chosen for your app",
            text: "We build apps with any technology. Cross-platform suits most business apps and saves time and budget with one codebase; native suits apps that need the deepest device features or performance. We recommend one once we know what your app needs to do.",
            items: ["Flutter", "React Native", "Swift (iOS)", "Kotlin (Android)", "Firebase", "Custom APIs"],
        },
        process: [
            { title: "Idea & scope", text: "We shape your idea into a clear feature list, starting with what users need most." },
            { title: "Design & prototype", text: "We design the screens and build a clickable prototype you can try before any code is written." },
            { title: "Build & connect", text: "We build the app and its backend, and connect payments, maps, notifications and your systems." },
            { title: "Test on real devices", text: "We test on a range of Android phones and iPhones, then fix and polish." },
            { title: "Launch & improve", text: "We publish to the stores, watch how people use the app and keep improving it." },
        ],
        works: [],
        faqs: [
            {
                q: "Do you build apps for both Android and iOS?",
                a: "Yes. Pixie Webs builds native Android and iOS apps, and cross-platform apps that share one codebase across both, so you can reach all your users.",
            },
            {
                q: "Native or cross-platform: which is right for my app?",
                a: "Cross-platform apps, built with tools like Flutter or React Native, share one codebase and suit most business apps. Native apps suit those that need the deepest device features or the highest performance. We recommend one based on your features, budget and timeline.",
            },
            {
                q: "How long does it take to build a mobile app?",
                a: "It depends on the features, screens and integrations involved. We often launch a focused first version sooner and add features in later updates. The timeline is agreed once the scope is clear.",
            },
            {
                q: "Do you publish the app to the App Store and Google Play?",
                a: "Yes. We prepare the store listings and screenshots, handle submission to the Apple App Store and Google Play Store, and take care of any review feedback.",
            },
            {
                q: "Can the app connect to my website or business system?",
                a: "Yes. Apps can share data with your website, online store or ERP through APIs, so customers, orders and stock stay in sync everywhere.",
            },
            {
                q: "Do you update the app after launch?",
                a: "Yes. We keep apps working with new Android and iOS versions, fix issues and add features as your users' needs grow.",
            },
        ],
        related: ["erp-crm-development", "web-development"],
    },

    // ── digital growth & support ──
    {
        slug: "digital-growth-support",
        name: "Digital Growth & Support",
        short: "Growth & Support",
        title: ["SEO, digital growth", "& support in Kerala."],
        metaTitle: "SEO, Digital Marketing & Website Support in Kerala | Pixie Webs",
        metaDescription:
            "SEO, social media, ads, content, website maintenance, hosting and support from Pixie Webs in Kerala: everything to grow your business online and keep your website, store or app running smoothly.",
        image: "/services/digital-growth.webp",
        focus: 0.63,
        summary: "SEO, marketing, maintenance, hosting and support: everything after launch, from one team.",
        answer: "Pixie Webs' Digital Growth & Support covers everything after launch: SEO, social media, paid ads and content to bring in customers, and the maintenance, hosting and technical support that keep your website, store or app fast and secure. One team looks after both the growth and the upkeep.",
        facts: [
            { label: "Covers", value: "SEO, marketing, maintenance, hosting and support" },
            { label: "Works with", value: "Sites we built, and sites we didn't" },
            { label: "Best for", value: "Businesses that want steady growth without an in-house team" },
            { label: "Clients in", value: CLIENTS_IN },
        ],
        included: [
            { title: "SEO", text: "Technical fixes, on-page optimisation, local SEO and your Google Business Profile, so customers find you." },
            { title: "Social media", text: "Planning, posts and creatives for the platforms your customers actually use." },
            { title: "Google & Meta ads", text: "Campaigns set up, tracked and tuned to bring in enquiries and sales, not just clicks." },
            { title: "Content", text: "Blog posts, landing pages and visuals that answer what your customers are searching for." },
            { title: "Maintenance & security", text: "Updates, backups, uptime and security monitoring, and small changes whenever you need them." },
            { title: "Hosting & support", text: "Reliable hosting, domains and email set up and managed, with quick help when something breaks." },
        ],
        stack: {
            title: "Growth you can measure",
            text: "Every month you see what changed: rankings, traffic, enquiries and what we did to move them. We work with the tools Google and Meta provide, so the numbers are yours and always open to you.",
            items: ["Google Search Console", "Google Analytics", "Google Business Profile", "Google Ads", "Meta Ads", "Uptime monitoring"],
        },
        process: [
            { title: "Audit", text: "We review your site, search visibility, competitors and current marketing to find the quickest wins." },
            { title: "Plan", text: "We set clear goals and a monthly plan across SEO, content, social and ads." },
            { title: "Do the work", text: "We fix, publish, run and maintain, every month, so your platforms keep improving." },
            { title: "Report", text: "You get a plain-language report of results and what we did, every month." },
            { title: "Improve", text: "We double down on what works and change what doesn't." },
        ],
        works: [],
        faqs: [
            {
                q: "What does Digital Growth & Support include?",
                a: "It covers everything after launch: SEO, social media marketing, Google and Meta ads, content, website maintenance, security, backups, hosting and technical support. You can take all of it or just the parts you need.",
            },
            {
                q: "How long does SEO take to show results?",
                a: "Technical fixes can help within weeks, but steady growth in rankings and traffic usually builds over three to six months, depending on your competition and starting point. We report progress every month so you can see the trend.",
            },
            {
                q: "Do you offer website maintenance?",
                a: "Yes. Maintenance covers software updates, backups, security and uptime monitoring and small content changes, so your website, store or app keeps running smoothly.",
            },
            {
                q: "Can you help with a website you didn't build?",
                a: "Yes. We can audit an existing site's speed, SEO and usability, fix what's holding it back and look after it from then on, whoever built it.",
            },
            {
                q: "Do you manage social media and paid ads?",
                a: "Yes. We plan and create posts, run Google and Meta ad campaigns and track the enquiries and sales they bring in, not just likes and clicks.",
            },
            {
                q: "What if something on my site stops working?",
                a: "Get in touch and we'll investigate and fix it. Clients on a support plan get priority help.",
            },
        ],
        related: ["web-development", "ecommerce-development"],
    },
]

export const serviceBySlug = (slug: string) => SERVICE_DETAILS.find((s) => s.slug === slug)
export const serviceHref = (slug: string) => `/services/${slug}`

/** questions for the /services overview */
export const OVERVIEW_FAQS: QA[] = [
    {
        q: "What services does Pixie Webs offer?",
        a: "Pixie Webs is a digital studio in Kerala, India, offering five services: website design and development, e-commerce store development, custom ERP and CRM systems, Android and iOS mobile apps, and digital growth and support, which covers SEO, marketing, maintenance and hosting.",
    },
    {
        q: "Which service is right for my business?",
        a: "If you need to be found and trusted online, start with a website. If you sell products, an online store. If your team runs on spreadsheets and paperwork, an ERP or CRM. If customers or staff need something in their pocket, an app. Not sure? Tell us what you want to achieve and we'll recommend the right mix.",
    },
    {
        q: "Do you work with clients outside India?",
        a: "Yes. Pixie Webs is based in Kerala and works with businesses across India, the UAE, Saudi Arabia, Oman, the UK and Australia. Projects run remotely, with calls, shared previews and regular updates.",
    },
    {
        q: "How much do your services cost?",
        a: "Every project is quoted on its own scope: the features, platforms and integrations involved. After a short discussion we share a clear, itemised quote, so you know exactly what you're paying for before work begins.",
    },
    {
        q: "Do you offer support after launch?",
        a: "Yes. Every project can continue with our Digital Growth & Support service: maintenance, security, hosting, SEO and new features, from the team that already knows your product.",
    },
]

/** the steps every project follows, for the overview */
export const OVERVIEW_STEPS: { title: string; text: string }[] = [
    { title: "Discover", text: "We learn about your business, your customers and what success looks like." },
    { title: "Plan", text: "A clear scope, timeline and quote, so you know what you're getting before we start." },
    { title: "Design", text: "Shaped around your brand, shared early and refined together with you." },
    { title: "Build", text: "Clean, fast and tested on every screen, with regular updates along the way." },
    { title: "Launch & grow", text: "We go live together, then keep improving with support and growth." },
]
