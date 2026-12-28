import { useTranslation } from 'react-i18next'
import { CADRAN_URL, LEXI_URL } from '../lib/constants'
import { FadeIn } from './FadeIn'
import { SectionHeader } from './SectionHeader'

const products = [
    { id: 'lexi', href: LEXI_URL },
    { id: 'cadran', href: CADRAN_URL },
    { id: 'intly' },
] as const

export function ProductBuilder() {
    const { t } = useTranslation()

    return (
        <section
            id="product-builder"
            className="scroll-mt-16 border-t border-line py-20 dark:border-line-dark md:py-28"
        >
            <div className="mx-auto max-w-content px-5 md:px-8">
                <FadeIn>
                    <SectionHeader
                        index="02"
                        eyebrow={t('productBuilder.eyebrow')}
                        title={t('productBuilder.title')}
                        lead={t('productBuilder.lead')}
                    />
                </FadeIn>

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                    {products.map((product, index) => (
                        <FadeIn key={product.id} delay={index * 0.05}>
                            <ProductCard
                                name={t(
                                    `productBuilder.items.${product.id}.name`
                                )}
                                status={t(
                                    `productBuilder.items.${product.id}.status`
                                )}
                                summary={t(
                                    `productBuilder.items.${product.id}.summary`
                                )}
                                detail={t(
                                    `productBuilder.items.${product.id}.detail`
                                )}
                                usage={t(
                                    `productBuilder.items.${product.id}.usage`
                                )}
                                href={
                                    'href' in product ? product.href : undefined
                                }
                                linkLabel={
                                    'href' in product
                                        ? t(
                                              `productBuilder.items.${product.id}.link`
                                          )
                                        : undefined
                                }
                            />
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}

function ProductCard({
    name,
    status,
    summary,
    detail,
    usage,
    href,
    linkLabel,
}: {
    name: string
    status: string
    summary: string
    detail: string
    usage: string
    href?: string
    linkLabel?: string
}) {
    return (
        <article className="flex h-full flex-col rounded-xl border border-line bg-canvas-muted p-7 transition-colors duration-300 hover:border-accent/40 dark:border-line-dark dark:bg-canvas-dark-muted dark:hover:border-accent-dark/50">
            <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-3xl text-ink dark:text-ink-dark">
                    {name}
                </h3>
                <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary dark:text-ink-dark-secondary">
                    <span className="h-1.5 w-1.5 rounded-full bg-copper dark:bg-copper-dark" />
                    {status}
                </span>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-ink dark:text-ink-dark">
                {summary}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary dark:text-ink-dark-secondary">
                {detail}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary dark:text-ink-dark-secondary">
                {usage}
            </p>
            {href && linkLabel ? (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-medium text-accent underline decoration-line underline-offset-4 hover:text-accent-hover dark:text-accent-dark dark:decoration-line-dark dark:hover:text-accent-dark-hover"
                >
                    {linkLabel}
                    <span aria-hidden="true">↗</span>
                </a>
            ) : null}
        </article>
    )
}
