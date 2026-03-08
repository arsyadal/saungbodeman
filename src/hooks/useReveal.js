import { useEffect, useRef } from 'react'

/**
 * Intersection Observer hook that adds the 'visible' class
 * to all .reveal elements inside the returned ref container.
 */
export default function useReveal() {
    const ref = useRef(null)

    useEffect(() => {
        const container = ref.current
        if (!container) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible')
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.12 }
        )

        const els = container.querySelectorAll('.reveal')
        els.forEach((el) => observer.observe(el))

        return () => observer.disconnect()
    }, [])

    return ref
}
