'use client'
import { usePathname } from 'next/navigation' // Corrected import path
import { useEffect } from 'react'

export default function AddClassBody() {
    const pathname = usePathname()

    useEffect(() => {
        const bodyElement = document.querySelector('body')

        if (bodyElement) {
            // Remove all classes
            bodyElement.classList.remove('home-1', 'home-2', 'home-3', 'home-4', 'home-5', 'home-6','auction-page','auction-banner-page')

            // Add class based on pathname
            // Add class based on pathname
            if (pathname === '/') {
                bodyElement.classList.add('home-1')
            }
            else if (pathname === '/home2') {
                bodyElement.classList.add('home-2')
            }
            else if (pathname === '/home3') {
                bodyElement.classList.add('home-3')
            }
            else if (pathname === '/home4') {
                bodyElement.classList.add('home-4')
            }
            else if (pathname === '/home5') {
                bodyElement.classList.add('home-5')
            }
            else if (pathname === '/home6') {
                bodyElement.classList.add('home-5')
            }
            else if (pathname === '/live-auction-2') {
                bodyElement.classList.add('auction-banner-page')
            }
            else if (pathname === '/live-auction') {
                bodyElement.classList.add('auction-page')
            }
        }
    }, [pathname])

    return null
}
