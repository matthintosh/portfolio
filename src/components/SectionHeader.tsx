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
            <p className="text-[13px] font-medium text-ink-secondary dark:text-ink-dark-secondary">
                {index} · {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl dark:text-ink-dark">
                {title}
            </h2>
            {lead ? (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg dark:text-ink-dark-secondary">
                    {lead}
                </p>
            ) : null}
        </div>
    )
}
