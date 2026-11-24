"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { serviceBySlug, serviceHref } from "@/lib/services"
import { testimonialBy } from "@/lib/testimonials"
import { WORKS, screen } from "@/lib/works"
import { Arrow, Breadcrumbs, Cta, EASE, Faqs, Heading, Line, Lockup, Reveal, Timeline, spotlight } from "./parts"
import styles from "./ServicePages.module.css"

const initials = (name: string) =>
    name
        .split(/\s+/)
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()

/**
 * One service's page, in the site's dark band: the heading and a direct
 * answer beside its photo, the facts at a glance, what's included, the stack,
 * how the project runs, related work, a client's words, questions, related
 * services and a call to action.
 */
export default function ServiceDetailPage({ slug }: { slug: string }) {
    const s = serviceBySlug(slug)
    if (!s) return null
    const works = s.works.map((w) => WORKS.find((x) => x.slug === w)).filter((w) => w !== undefined)
    const quote = s.testimonial ? testimonialBy(s.testimonial) : undefined
    const related = s.related.map(serviceBySlug).filter((r) => r !== undefined)

    return (
        <main className={styles.page}>
            <Lockup />

            {/* ── the heading, the answer and the photo ── */}
            <section className={`${styles.hero} ${styles.detailHero}`}>
                <div className={styles.heroText}>
                    <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: s.short }]} />
                    <h1 className={styles.title}>
                        <Line delay={0.15}>{s.title[0]}</Line>
                        <Line delay={0.27} em>
                            {s.title[1]}
                        </Line>
                    </h1>
                    <motion.p
                        className={styles.lede}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
                    >
                        {s.answer}
                    </motion.p>
                    <motion.div
                        className={styles.heroActions}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
                    >
                        <a href="/contact" className={styles.pill}>
                            Discuss Your Project
                            <span className={styles.pillIcon}>
                                <Arrow />
                            </span>
                        </a>
                    </motion.div>
                </div>
                <motion.div
                    className={styles.heroPhoto}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.25, ease: EASE }}
                >
                    <Image
                        src={s.image}
                        alt=""
                        fill
                        priority
                        sizes="(max-width: 900px) 100vw, 45vw"
                        style={{ objectPosition: `${s.focus * 100}% 50%` }}
                    />
                </motion.div>
            </section>

            {/* ── at a glance ── */}
            <section className={styles.section} aria-label="At a glance">
                <dl className={styles.facts}>
                    {s.facts.map((f, i) => (
                        <Reveal key={f.label} className={styles.fact} delay={i * 0.06}>
                            <dt className={styles.tag}>{f.label}</dt>
                            <dd className={styles.factValue}>{f.value}</dd>
                        </Reveal>
                    ))}
                </dl>
            </section>

            {/* ── what's included ── */}
            <section className={styles.section} aria-labelledby="included-title">
                <Heading id="included-title" tag="What's included" title="What you" em="get." />
                <ul className={styles.cards}>
                    {s.included.map((it, i) => (
                        <Reveal as="li" key={it.title} delay={(i % 3) * 0.08}>
                            <div className={styles.card} onPointerMove={spotlight}>
                                <span className={styles.cardNum}>{String(i + 1).padStart(2, "0")}</span>
                                <h3 className={styles.cardTitle}>{it.title}</h3>
                                <p className={styles.cardText}>{it.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </section>

            {/* ── the stack ── */}
            <section className={`${styles.section} ${styles.stack}`} aria-labelledby="stack-title">
                <Reveal>
                    <p className={styles.tag}>Technology</p>
                    <h2 id="stack-title" className={styles.stackTitle}>
                        {s.stack.title}
                    </h2>
                </Reveal>
                <Reveal delay={0.1}>
                    <p className={styles.stackText}>{s.stack.text}</p>
                    <ul className={styles.chips}>
                        {s.stack.items.map((x) => (
                            <li key={x}>{x}</li>
                        ))}
                    </ul>
                </Reveal>
            </section>

            {/* ── how it runs ── */}
            <section className={`${styles.section} ${styles.process}`} aria-labelledby="process-title">
                <Heading id="process-title" tag="Our process" title="How it" em="works." />
                <Timeline steps={s.process} />
            </section>

            {/* ── related work ── */}
            {works.length > 0 && (
                <section className={styles.section} aria-labelledby="work-title">
                    <Heading id="work-title" tag="Our work" title="Recent" em="projects." />
                    <ul className={styles.works}>
                        {works.map((w, i) => {
                            const live = w.href !== ""
                            return (
                                <Reveal as="li" key={w.slug} delay={(i % 3) * 0.08}>
                                    <a
                                        href={live ? w.href : "/work"}
                                        {...(live ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                        className={styles.work}
                                    >
                                        <span className={styles.workShot}>
                                            <Image src={screen(w.slug, 1, 960)} alt={`${w.name} ${live ? "website" : "system"}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                                        </span>
                                        <span className={styles.workMeta}>
                                            <span className={styles.workKind}>{w.kind}</span>
                                            <span className={styles.workName}>
                                                {w.name}
                                                <Arrow />
                                            </span>
                                        </span>
                                    </a>
                                </Reveal>
                            )
                        })}
                    </ul>
                    <Reveal className={styles.moreWork}>
                        <a href="/work" className={styles.textLink}>
                            See all our work
                            <Arrow />
                        </a>
                    </Reveal>
                </section>
            )}

            {/* ── a client's words ── */}
            {quote && (
                <section className={styles.section} aria-label="What our client says">
                    <Reveal>
                        <figure className={styles.quote}>
                            <blockquote>
                                <p>&ldquo;{quote.quote}&rdquo;</p>
                            </blockquote>
                            <figcaption className={styles.quoteBy}>
                                <span className={styles.quoteAvatar} aria-hidden="true">
                                    {initials(quote.name)}
                                </span>
                                <span>
                                    <span className={styles.quoteName}>{quote.name}</span>
                                    <span className={styles.quoteRole}>{quote.role}</span>
                                </span>
                            </figcaption>
                        </figure>
                    </Reveal>
                </section>
            )}

            {/* ── questions ── */}
            <section className={`${styles.section} ${styles.faqSection}`} aria-labelledby="faq-title">
                <Heading id="faq-title" tag="FAQs" title="Questions," em="answered." />
                <Faqs faqs={s.faqs} />
            </section>

            {/* ── related services ── */}
            <section className={styles.section} aria-labelledby="related-title">
                <Heading id="related-title" tag="Related services" title="Often paired" em="with this." />
                <ul className={styles.related}>
                    {related.map((r, i) => (
                        <Reveal as="li" key={r.slug} delay={i * 0.08}>
                            <a href={serviceHref(r.slug)} className={styles.relatedCard} onPointerMove={spotlight}>
                                <span className={styles.relatedImg} aria-hidden="true">
                                    <Image src={r.image} alt="" fill sizes="(max-width: 700px) 100vw, 40vw" style={{ objectPosition: `${r.focus * 100}% 50%` }} />
                                </span>
                                <span className={styles.relatedBody}>
                                    <span className={styles.relatedName}>{r.name}</span>
                                    <span className={styles.relatedText}>{r.summary}</span>
                                </span>
                                <span className={styles.rowArrow} aria-hidden="true">
                                    <Arrow />
                                </span>
                            </a>
                        </Reveal>
                    ))}
                </ul>
                <Reveal className={styles.moreWork}>
                    <a href="/services" className={styles.textLink}>
                        All services
                        <Arrow />
                    </a>
                </Reveal>
            </section>

            <Cta title="Let's talk about" em="your project." text="Tell us what you have in mind. We'll come back with a clear plan, timeline and quote." />
        </main>
    )
}
