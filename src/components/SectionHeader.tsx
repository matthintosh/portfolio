type SectionHeaderProps = {
    index: string
    eyebrow: string
    title: string
    lead?: string
}

export function SectionHeader({
    index,
    eyebrow,
    title,
    lead,
}: SectionHeaderProps) {
    return (
        <div className="max-w-3xl">
            <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-copper dark:text-copper-dark">
                {index} · {eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[1.1] text-ink md:text-5xl dark:text-ink-dark">
                {title}
            </h2>
            {lead ? (
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary dark:text-ink-dark-secondary">
                    {lead}
                </p>
            ) : null}
        </div>
    )
}
