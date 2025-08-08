'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function MobileMenu({ isMobileMenu }) {
    const [isActive, setIsActive] = useState(0)

    const handleClick = (key) => {
        setIsActive(prevState => prevState === key ? null : key)
    }
    const pathname = usePathname()
    const [currentMenuItem, setCurrentMenuItem] = useState("")

    useEffect(() => {
        setCurrentMenuItem(pathname)
    }, [pathname])

    const checkCurrentMenuItem = (path) => currentMenuItem === path ? "current-item" : ""
    const checkParentActive = (paths) => paths.some(path => currentMenuItem.startsWith(path)) ? "current-menu-item" : ""

    return (
        <>
            <nav id="main-nav-mobi" className="main-nav" style={{ display: `${isMobileMenu ? "block" : "none"}` }}>
                <ul id="menu-primary-menu" className="menu">
                    <li className={`menu-item menu-item-has-children ${checkParentActive([
                        "/home2",
                        "/home3",
                        "/home4",
                        "/home5",
                        "/home6",
                    ])}`}>
                        <Link href="#">Home</Link>
                        <span className={`arrow ${isActive == 1 ? "active" : ""} `} onClick={() => handleClick(1)} />
                        <ul className="sub-menu" style={{ display: `${isActive == 1 ? "block" : "none"}` }}>
                            <li className={`menu-item ${checkCurrentMenuItem("/")}`}><Link href="/">Home 1</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/home2")}`}><Link href="/home2">Home 2</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/home3")}`}><Link href="/home3">Home 3</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/home4")}`}><Link href="/home4">Home 4</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/home5")}`}><Link href="/home5">Home 5</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/home6")}`}><Link href="/home6">Home 6</Link></li>
                        </ul>
                    </li>
                    <li className={`menu-item menu-item-has-children ${checkParentActive([
                        "/explore-grid",
                        "/explore-banner",
                        "/explore-sidebar-3-item",
                        "/explore-sidebar-4-item",
                        "/collection",
                        "/live-auction",
                        "/live-auction-2",
                        "/item-details",
                        "/item-details-2",
                    ])}`}>
                        <Link href="#">Explore</Link>
                        <span className={`arrow ${isActive == 2 ? "active" : ""} `} onClick={() => handleClick(2)} />
                        <ul className="sub-menu" style={{ display: `${isActive == 2 ? "block" : "none"}` }}>
                            <li className={`menu-item ${checkCurrentMenuItem("/explore-grid",)}`}><Link href="/explore-grid">Explore</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/explore-banner",)}`}><Link href="/explore-banner">Explore 2</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/explore-sidebar-3-item",)}`}><Link href="/explore-sidebar-3-item">Explore 3 Item</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/explore-sidebar-4-item",)}`}><Link href="/explore-sidebar-4-item">Explore 4 Item</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/collection",)}`}><Link href="/collection">Collection</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/live-auction",)}`}><Link href="/live-auction">Live Auction</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/live-auction-2",)}`}><Link href="/live-auction-2">Live Auction 2</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/item-details",)}`}><Link href="/item-details">Item Details</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/item-details-2",)}`}><Link href="/item-details-2">Item Details 2</Link></li>
                        </ul>
                    </li>
                    <li className={`menu-item menu-item-has-children ${checkParentActive([
                        "/inventory",
                        "/wallet-board",
                        "/history-board",
                        "/follow-board",
                        "/favorite-board",
                        "/edit-profile-board",
                        "/edit-profile-board2",
                        "/ranking",
                        "/help-center",
                        "/faq",
                        "/connect-wallet",
                        "/login",
                        "/signup",
                    ])}`}>
                        <Link href="#">Pages</Link>
                        <span className={`arrow ${isActive == 3 ? "active" : ""} `} onClick={() => handleClick(3)} />
                        <ul className="sub-menu" style={{ display: `${isActive == 3 ? "block" : "none"}` }}>
                            <li className={`menu-item ${checkCurrentMenuItem("/inventory",)}`}><Link href="/inventory">Dashboard Inventory</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/wallet-board",)}`}><Link href="/wallet-board">Dashboard Wallet</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/history-board",)}`}><Link href="/history-board">Dashboard History</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/follow-board",)}`}><Link href="/follow-board">Dashboard Following</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/favorite-board",)}`}><Link href="/favorite-board">Dashboard Favorites</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/edit-profile-board",)}`}><Link href="/edit-profile-board">Dashboard Edit Profile 1</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/edit-profile-board2",)}`}><Link href="/edit-profile-board2">Dashboard Edit Profile 2</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/ranking",)}`}><Link href="/ranking">Ranking</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/help-center",)}`}><Link href="/help-center">Help Center</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/faq",)}`}><Link href="/faq">FAQ</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/connect-wallet",)}`}><Link href="/connect-wallet">Connect Wallet</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/login",)}`}><Link href="/login">Login</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/signup",)}`}><Link href="/signup">Sign Up</Link></li>
                        </ul>
                    </li>
                    <li className={`menu-item ${pathname === "/add-NFT" ? "current-menu-item" : ""}`}>
                        <Link href="/add-NFT">Create</Link>
                    </li>
                    <li className={`menu-item menu-item-has-children ${checkParentActive([
                        "/blog",
                        "/blog2",
                        "/blog-details",
                        "/blog-details2",
                    ])}`}>
                        <Link href="#">Blog</Link>
                        <span className={`arrow ${isActive == 4 ? "active" : ""} `} onClick={() => handleClick(4)} />
                        <ul className="sub-menu" style={{ display: `${isActive == 4 ? "block" : "none"}` }}>
                            <li className={`menu-item ${checkCurrentMenuItem("/blog",)}`}><Link href="/blog">Blog 1</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/blog2",)}`}><Link href="/blog2">Blog 2</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/blog-details",)}`}><Link href="/blog-details">Blog Details 1</Link></li>
                            <li className={`menu-item ${checkCurrentMenuItem("/blog-details2",)}`}><Link href="/blog-details2">Blog Details 2</Link></li>
                        </ul>
                    </li>
                    <li className={`menu-item ${pathname === "/contact" ? "current-menu-item" : ""}`}>
                        <Link href="/contact">Contact</Link>
                    </li>
                </ul>
            </nav>
        </>
    )
}
