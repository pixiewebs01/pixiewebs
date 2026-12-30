"use client"

import { useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"
import { OVERVIEW_FAQS, OVERVIEW_STEPS, SERVICE_DETAILS, serviceHref } from "@/lib/services"
import { Arrow, Breadcrumbs, Cta, EASE, Faqs, Heading, Line, Lockup, Reveal } from "./parts"
import styles from "./ServicePages.module.css"

const PLACES = [
    { name: "Kerala, India", note: "Home base" },
    { name: "Across India", note: "Clients nationwide" },
    { name: "Dubai", note: "United Arab Emirates" },
    { name: "Across the UAE", note: "Remote projects" },
    { name: "Saudi Arabia", note: "Remote projects" },
    { name: "Oman", note: "Remote projects" },
    { name: "United Kingdom", note: "Remote projects" },
    { name: "Australia", note: "Remote projects" },
]

const INDUSTRIES = [
    "Retail & D2C",
    "Travel & tourism",
    "Healthcare & clinics",
    "Hospitality & events",
    "Logistics & shipping",
    "Fitness & wellness",
    "Fashion & beauty",
    "Food & exports",
    "Automotive",
    "Professional services",
]

/**
 * The services list: big rows linking to each service's page. On a desktop,
 * the hovered service's photo follows the pointer, just behind the names.
 */
function ServiceList() {
    const [hover, setHover] = useState<number | null>(null)
    const reduce = useReducedMotion()
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const sx = useSpring(x, { stiffness: 260, damping: 30, mass: 0.6 })
    const sy = useSpring(y, { stiffness: 260, damping: 30, mass: 0.6 })

    return (
        <div
            className={styles.list}
            onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return
                const r = e.currentTarget.getBoundingClientRect()
                x.set(e.clientX - r.left)
                y.set(e.clientY - r.top)
            }}
            onPointerLeave={() => setHover(null)}
        >
            <ol className={styles.rows}>
                {SERVICE_DETAILS.map((s, i) => (
                    <Reveal as="li" key={s.slug} delay={i * 0.06}>
                        <a
                            href={serviceHref(s.slug)}
                            className={styles.row}
                            data-dim={hover !== null && hover !== i}
                            onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
                        >
                            <span className={styles.rowNum}>{String(i + 1).padStart(2, "0")}</span>
                            <div className={styles.rowMain}>
                                <h3 className={styles.rowName}>{s.name}</h3>
                                <p className={styles.rowSummary}>{s.summary}</p>
                            </div>
                            {/* a small photo in the row on phones and tablets */}
                            <span className={styles.rowThumb} aria-hidden="true">
                                <Image src={s.image} alt="" fill sizes="160px" style={{ objectPosition: `${s.focus * 100}% 50%` }} />
                            </span>
                            <span className={styles.rowArrow} aria-hidden="true">
                                <Arrow />
                            </span>
                        </a>
                    </Reveal>
                ))}
            </ol>

            {/* the floating photo, desktop only */}
            {!reduce && (
                <motion.div className={styles.float} style={{ x: sx, y: sy }} aria-hidden="true">
                    <AnimatePresence>
                        {hover !== null && (
                            <motion.div
                                key={hover}
                                className={styles.floatImg}
                                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.35, ease: EASE }}
                            >
                                <Image
                                    src={SERVICE_DETAILS[hover].image}
                                    alt=""
                                    fill
                                    sizes="380px"
                                    style={{ objectPosition: `${SERVICE_DETAILS[hover].focus * 100}% 50%` }}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
        </div>
    )
}

/**
 * /services: what Pixie Webs does, in the site's dark band. A statement, the
 * five services as big rows (each linking to its own page), where we work and
 * who for, how every project runs, common questions and a call to action.
 */
export default function ServicesOverview() {
    return (
        <main className={styles.page}>
            <Lockup />

            <section className={styles.hero}>
                <div className={styles.heroText}>
                    <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services" }]} />
                    <h1 className={styles.title}>
                        <Line delay={0.15}>Everything your business</Line>
                        <Line delay={0.27} em>
                            needs online.
                        </Line>
                    </h1>
                    <motion.p
                        className={styles.lede}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
                    >
                        Pixie Webs is a digital studio in Kerala, India. We design and build websites, online stores,
                        ERP and CRM systems and mobile apps, then help them grow with SEO, marketing and support, for
                        businesses across India, the UAE, Saudi Arabia, Oman, the UK and Australia.
                    </motion.p>
                </div>
            </section>

            <section className={styles.section} aria-labelledby="list-title">
                <h2 id="list-title" className={styles.srOnly}>
                    Our services
                </h2>
                <ServiceList />
            </section>

            <section className={styles.section} aria-labelledby="where-title">
                <Heading id="where-title" tag="Where we work" title="From Kerala," em="to the world." />
                <ul className={styles.places}>
                    {PLACES.map((p, i) => (
                        <Reveal as="li" key={p.name} className={styles.place} delay={i * 0.06}>
                            <span className={styles.placeName}>{p.name}</span>
                            <span className={styles.placeNote}>{p.note}</span>
                        </Reveal>
                    ))}
                </ul>
                <Reveal className={styles.industries}>
                    <p className={styles.tag}>Industries we&rsquo;ve built for</p>
                    <ul className={styles.chips}>
                        {INDUSTRIES.map((x) => (
                            <li key={x}>{x}</li>
                        ))}
                    </ul>
                    <a href="/work" className={styles.textLink}>
                        See our work
                        <Arrow />
                    </a>
                </Reveal>
            </section>

            <section className={`${styles.section} ${styles.process}`} aria-labelledby="process-title">
                <Heading id="process-title" tag="How we work" title="One way of" em="working.">
                    <p className={styles.headText}>Whatever we build, every project follows the same clear steps, so you always know what happens next.</p>
                </Heading>
                <ol className={styles.flow}>
                    {OVERVIEW_STEPS.map((s, i) => (
                        <Reveal as="li" key={s.title} className={styles.flowStep} delay={i * 0.07}>
                            <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                            <h3 className={styles.flowTitle}>{s.title}</h3>
                            <p className={styles.flowText}>{s.text}</p>
                        </Reveal>
                    ))}
                </ol>
            </section>

            <section className={`${styles.section} ${styles.faqSection}`} aria-labelledby="faq-title">
                <Heading id="faq-title" tag="FAQs" title="Questions," em="answered." />
                <Faqs faqs={OVERVIEW_FAQS} />
            </section>

            <Cta title="Not sure where" em="to start?" text="Tell us what you want to achieve. We'll recommend the right mix and share a clear plan." />
        </main>
    )
}
