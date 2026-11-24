"use client"

import { useRef, type ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"
import Logo from "@/components/Logo"
import { whatsappLink } from "@/lib/contact"
import type { QA } from "@/lib/services"
import styles from "./ServicePages.module.css"

export const EASE = [0.22, 0.8, 0.24, 1] as const

export function Arrow() {
    return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
        </svg>
    )
}

/** the logo lockup at the top left, lined up with the fixed Menu button */
export function Lockup() {
    return (
        <a href="/" className={styles.lockup} aria-label="Pixie Webs home">
            <Logo tone="light" className={styles.logo} />
            <span aria-hidden="true" className={styles.divider} />
            <span className={styles.brand}>PIXIE WEBS</span>
        </a>
    )
}

/** Home / Services / …: the trail back up (its structured data is on the page) */
export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
    return (
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <ol>
                {items.map((it, i) => (
                    <li key={it.name}>
                        {it.href ? <a href={it.href}>{it.name}</a> : <span aria-current="page">{it.name}</span>}
                        {i < items.length - 1 && (
                            <span aria-hidden="true" className={styles.crumbSep}>
                                /
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    )
}

/** one line of a heading, rising out of its own mask */
export function Line({ children, delay, em }: { children: string; delay: number; em?: boolean }) {
    const Tag = em ? motion.em : motion.span
    return (
        <span className={styles.line}>
            <Tag initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, delay, ease: EASE }}>
                {children}
            </Tag>
        </span>
    )
}

/** fades and rises into view once */
export function Reveal({ children, className, delay = 0, as = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" }) {
    const Tag = as === "li" ? motion.li : motion.div
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, delay, ease: EASE }}
        >
            {children}
        </Tag>
    )
}

/** a section heading: small capitals, then white over silver */
export function Heading({ id, tag, title, em, children }: { id: string; tag: string; title: string; em: string; children?: ReactNode }) {
    return (
        <Reveal className={styles.head}>
            <p className={styles.tag}>{tag}</p>
            <h2 id={id} className={styles.sectionTitle}>
                <span>{title}</span>
                <em>{em}</em>
            </h2>
            {children}
        </Reveal>
    )
}

/** glass cards with a spotlight that follows the pointer */
export function spotlight(e: React.PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`)
}

/** numbered steps, with a line that draws down them as the page scrolls */
export function Timeline({ steps }: { steps: { title: string; text: string }[] }) {
    const ref = useRef<HTMLOListElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] })
    const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.5 })

    return (
        <ol ref={ref} className={styles.steps}>
            <span className={styles.track} aria-hidden="true">
                <motion.span className={styles.trackFill} style={{ scaleY: reduce ? 1 : drawn }} />
            </span>
            {steps.map((s, i) => (
                <motion.li
                    key={s.title}
                    className={styles.step}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "0px 0px -25% 0px" }}
                    transition={{ duration: 0.7, ease: EASE }}
                >
                    <span className={styles.stepDot} aria-hidden="true" />
                    <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                    <div>
                        <h3 className={styles.stepTitle}>{s.title}</h3>
                        <p className={styles.stepText}>{s.text}</p>
                    </div>
                </motion.li>
            ))}
        </ol>
    )
}

/**
 * Questions that open in place. Plain <details>, so every answer is in the
 * page for search engines and works without JavaScript.
 */
export function Faqs({ faqs }: { faqs: QA[] }) {
    return (
        <div className={styles.faqs}>
            {faqs.map((f, i) => (
                <Reveal key={f.q} delay={i * 0.04}>
                    <details className={styles.faq} name="faq">
                        <summary className={styles.faqQ}>
                            <h3>{f.q}</h3>
                            <span className={styles.faqIcon} aria-hidden="true" />
                        </summary>
                        <p className={styles.faqA}>{f.a}</p>
                    </details>
                </Reveal>
            ))}
        </div>
    )
}

/** the closing call to action */
export function Cta({ title, em, text }: { title: string; em: string; text: string }) {
    return (
        <section className={styles.cta} aria-labelledby="services-cta">
            <Reveal>
                <h2 id="services-cta" className={styles.ctaTitle}>
                    <span>{title}</span>
                    <em>{em}</em>
                </h2>
            </Reveal>
            <p className={styles.ctaText}>{text}</p>
            <div className={styles.ctaActions}>
                <a href="/contact" className={styles.pill}>
                    Start a Project
                    <span className={styles.pillIcon}>
                        <Arrow />
                    </span>
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={styles.ghost}>
                    Chat on WhatsApp
                </a>
            </div>
        </section>
    )
}
