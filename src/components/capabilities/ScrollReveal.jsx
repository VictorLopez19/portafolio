import "./ScrollReveal.scss"
import {useEffect} from 'react'
import {useConstants} from "/src/hooks/constants.js"
import {useUtils} from "/src/hooks/utils.js"

/**
 * @description Anima los elementos de cada sección cuando entran en pantalla al hacer scroll.
 * No renderiza nada: marca los elementos con `data-reveal` y CSS se encarga de la animación.
 */
const TARGETS = [
    {
        type: "up",
        selector: [
            ".section-header",
            ".article-title",
            ".article-category-filter",
            ".article-text-excerpt",
            ".article-text-item",
            ".article-info-list-item",
            ".article-inline-list-item",
            ".article-thread-item",
            ".article-timeline-item",
            ".article-contact-form"
        ].join(",")
    },
    {
        type: "zoom",
        selector: [
            ".article-cards-item",
            ".article-portfolio-item",
            ".article-skills-item",
            ".article-stack-item",
            ".article-facts-item",
            ".article-testimonials-item"
        ].join(",")
    }
]

const ALL_SELECTORS = TARGETS.map(target => target.selector).join(",")

function ScrollReveal() {
    const constants = useConstants()
    const utils = useUtils()

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches

        if(prefersReducedMotion || utils.storage.getWindowVariable("suspendAnimations"))
            return

        const afterLoadingClass = constants.HTML_CLASSES.bodyAfterLoading

        const intersectionObserver = new IntersectionObserver((entries) => {
            const entering = entries
                .filter(entry => entry.isIntersecting)
                .sort((a, b) =>
                    (a.boundingClientRect.top - b.boundingClientRect.top) ||
                    (a.boundingClientRect.left - b.boundingClientRect.left)
                )

            entering.forEach((entry, index) => {
                entry.target.style.setProperty("--reveal-index", Math.min(index, 6))
                entry.target.setAttribute("data-reveal", "visible")
                intersectionObserver.unobserve(entry.target)
            })
        }, { threshold: 0, rootMargin: "0px 0px -6% 0px" })

        const scan = () => {
            // Mientras el preloader está activo no se anima nada.
            if(!document.body.classList.contains(afterLoadingClass))
                return

            document.querySelectorAll(ALL_SELECTORS).forEach(element => {
                if(element.hasAttribute("data-reveal"))
                    return

                // Solo se anima el elemento más externo para no duplicar efectos.
                if(element.parentElement?.closest("[data-reveal]"))
                    return

                const target = TARGETS.find(item => element.matches(item.selector))
                element.setAttribute("data-reveal", "pending")
                element.setAttribute("data-reveal-type", target?.type || "up")
                intersectionObserver.observe(element)
            })
        }

        const contentObserver = new MutationObserver(scan)
        contentObserver.observe(document.body, { childList: true, subtree: true })

        const bodyClassObserver = new MutationObserver(scan)
        bodyClassObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] })

        scan()

        return () => {
            contentObserver.disconnect()
            bodyClassObserver.disconnect()
            intersectionObserver.disconnect()

            document.querySelectorAll("[data-reveal]").forEach(element => {
                element.removeAttribute("data-reveal")
                element.removeAttribute("data-reveal-type")
                element.style.removeProperty("--reveal-index")
            })
        }
    }, [])

    return null
}

export default ScrollReveal
