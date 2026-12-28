import { useTranslation } from 'react-i18next'
import { CADRAN_URL, LEXI_URL } from '../lib/constants'
import { FadeIn } from './FadeIn'

const products = [
    { id: 'lexi', href: LEXI_URL },
    { id: 'cadran', href: CADRAN_URL },
    { id: 'intly' },
] as const

export function ProductBuilder() {
    const { t } = useTranslation()

    return (
        <section id="product-builder" className="scroll-mt-16 py-20 md:py-28">
            <div className="mx-auto max-w-content px-5 md:px-8">
                <FadeIn>
                    <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-ink-secondary dark:text-ink-dark-secondary">
                        {t('productBuilder.eyebrow')}
                    </p>
                    <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tightest md:text-5xl">
                        {t('productBuilder.title')}
                    </h2>
                    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary dark:text-ink-dark-secondary">
                        {t('productBuilder.lead')}
                    </p>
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
        <article className="flex h-full flex-col rounded-[28px] border border-black/5 bg-canvas-muted p-7 dark:border-white/10 dark:bg-canvas-dark-muted">
            <div className="flex items-start justify-between gap-3">
                <h3 className="text-2xl font-semibold tracking-tight">
                    {name}
                </h3>
                <span className="mt-1 shrink-0 rounded-full border border-black/10 px-2.5 py-1 text-[11px] font-medium tracking-wide text-ink-secondary dark:border-white/15 dark:text-ink-dark-secondary">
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
                    className="mt-auto inline-flex pt-6 text-[15px] font-medium text-accent hover:underline dark:text-accent-dark"
                >
                    {linkLabel}
                </a>
            ) : null}
        </article>
    )
}
