'use client'

import { useEffect } from "react"

//un solo observer que revela todo [data-reveal] cuando entra en pantalla; deja de observar cada elemento tras revelarlo.
//solo activa las animaciones de entrada cuando cada elemento aparece al hacer scroll.


export default function RevealOnScroll() { 
    useEffect(() => {
        const elements = document.querySelectorAll("[data-reveal]")

        if (!("IntersectionObserver" in window)) {
            elements.forEach((element) => element.classList.add("is-revealed"))
            return
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-revealed")
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.1 }
        )

        elements.forEach((element) => observer.observe(element))

        return () => observer.disconnect()
    }, [])

    return null
}
