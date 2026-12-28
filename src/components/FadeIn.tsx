import { motion, useReducedMotion } from 'framer-motion'
import { PropsWithChildren } from 'react'

type FadeInProps = PropsWithChildren<{
    className?: string
    delay?: number
}>

export function FadeIn({ children, className, delay = 0 }: FadeInProps) {
    const reduceMotion = useReducedMotion()

    if (reduceMotion) {
        return <div className={className}>{children}</div>
    }

    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
                duration: 0.55,
                delay,
                ease: [0.25, 0.1, 0.25, 1],
            }}
        >
            {children}
        </motion.div>
    )
}
