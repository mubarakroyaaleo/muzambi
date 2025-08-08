'use client'
import RangeSlider from "@/components/elements/RangeSlider"
import Wishlist from "@/components/elements/Wishlist"
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState } from 'react'
export default function ExploreSidebar4() {
    const [isActive, setIsActive] = useState([1])
    const handleClick = (index) => {
        setIsActive(prevIndexes => {
            if (prevIndexes.includes(index)) {
                return prevIndexes.filter(item => item !== index)
            } else {
                return [...prevIndexes, index]
            }
        })
    }
    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Explore 4 Item" breadcrumbHeading>
                <section className="tf-explore-sidebar">
                    <div className="tf-container">
                        <div className="row ">
                            <div className="col-md-3">
                                <div className="sidebar sidebar-explore">
                                    <div className="widget widget-search">
                                        <h6 className="widget-title">Search</h6>
                                        <form action="#">
                                            <input type="text" placeholder="Search NFT" required />
                                            <Link className="btn-search" href="#"><i className="icon-fl-search-filled" /></Link>
                                        </form>
                                    </div>
                                    <div className="widget widget-status widget-accordion">
                                        <h6 className={isActive.includes(1) ? "widget-title active" : "widget-title"} onClick={() => handleClick(1)}>Status</h6>
                                        <div className="widget-content" style={{ display: `${isActive.includes(1) ? "block" : "none"}` }}>
                                            <form action="#" className="form-checkbox">
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" defaultChecked="checked" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>Buy Now</span>
                                                </label>
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>On Auctions</span>
                                                </label>
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>Has Offers</span>
                                                </label>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="widget widget-category widget-accordion">
                                        <h6 className={isActive.includes(2) ? "widget-title active" : "widget-title"} onClick={() => handleClick(2)}>Categories</h6>
                                        <div className="widget-content" style={{ display: `${isActive.includes(2) ? "block" : "none"}` }}>
                                            <form action="#" className="form-checkbox">
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>Art</span>
                                                </label>
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>Music</span>
                                                </label>
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" defaultChecked="checked" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>Domain Names</span>
                                                </label>
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>Virtual Worlds</span>
                                                </label>
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>Trading  Cards</span>
                                                </label>
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" defaultChecked="checked" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>Collectibles</span>
                                                </label>
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>Sports</span>
                                                </label>
                                                <label className="checkbox-item">
                                                    <span className="custom-checkbox">
                                                        <input type="checkbox" />
                                                        <span className="btn-checkbox" />
                                                    </span>
                                                    <span>Utility</span>
                                                </label>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="widget widget-price">
                                        <h6 className="widget-title">Price</h6>
                                        <img src="/assets/images/svg/range-price-dark.svg" alt="Image" id="img-range-price" />
                                        <RangeSlider />
                                    </div>
                                    <div className="widget widget-chain">
                                        <h6 className="widget-title">Chains</h6>
                                        <select className="custom-select" id="chains-select">
                                            <option value="ethereum">Ethereum (ETH)</option>
                                            <option value="usd">United States Dollar (USD)</option>
                                            <option value="solana">Solana (SOL)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-9 ">
                                <div className="top-option">
                                    <div className="left-option">Showing 1–9 of 144 results</div>
                                    <div className="right-option">
                                        <select className="custom-select" id="single-item-select">
                                            <option selected>Single Items</option>
                                            <option>All Items</option>
                                            <option>Bundles</option>
                                        </select>
                                        <select className="custom-select" id="item-category-select">
                                            <option>Recently Listed</option>
                                            <option selected>Recently Created</option>
                                            <option>Recently Sold</option>
                                            <option>Recently Received</option>
                                            <option>Recently Soon</option>
                                            <option>Recently Low to High</option>
                                            <option>Recently Last Sale</option>
                                            <option>Oldest</option>
                                        </select>
                                        <ul className="option-view">
                                            <li><Link href="#" className="btn-grid active"><svg width={18} height={18} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M5.59811 0H2.40189C1.07801 0 0 1.07855 0 2.40188V5.59906C0 6.93083 1.07801 8 2.40189 8H5.59811C6.93144 8 8 6.93083 8 5.59906V2.40188C8 1.07855 6.93144 0 5.59811 0Z" fill="white" />
                                                <path d="M5.59811 10H2.40189C1.07801 10 0 11.0785 0 12.4019V15.5991C0 16.9308 1.07801 18 2.40189 18H5.59811C6.93144 18 8 16.9308 8 15.5991V12.4019C8 11.0785 6.93144 10 5.59811 10Z" fill="white" />
                                                <path d="M15.5981 0H12.4019C11.0686 0 10 1.07855 10 2.40188V5.59906C10 6.93083 11.0686 8 12.4019 8H15.5981C16.922 8 18 6.93083 18 5.59906V2.40188C18 1.07855 16.922 0 15.5981 0Z" fill="white" />
                                                <path d="M15.5981 10H12.4019C11.0686 10 10 11.0701 10 12.4019V15.5991C10 16.9215 11.0686 18 12.4019 18H15.5981C16.922 18 18 16.9215 18 15.5991V12.4019C18 11.0701 16.922 10 15.5981 10Z" fill="white" />
                                            </svg>
                                            </Link></li>
                                            <li><Link href="#" className="btn-list"><svg width={18} height={18} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M3.49882 0H1.50118C0.673759 0 0 0.674092 0 1.50117V3.49941C0 4.33177 0.673759 5 1.50118 5H3.49882C4.33215 5 5 4.33177 5 3.49941V1.50117C5 0.674092 4.33215 0 3.49882 0Z" fill="white" />
                                                <path d="M3.49882 6.5H1.50118C0.673759 6.5 0 7.17409 0 8.00117V9.99941C0 10.8318 0.673759 11.5 1.50118 11.5H3.49882C4.33215 11.5 5 10.8318 5 9.99941V8.00117C5 7.17409 4.33215 6.5 3.49882 6.5Z" fill="white" />
                                                <path d="M3.49882 13H1.50118C0.673759 13 0 13.6741 0 14.5012V16.4994C0 17.3318 0.673759 18 1.50118 18H3.49882C4.33215 18 5 17.3318 5 16.4994V14.5012C5 13.6741 4.33215 13 3.49882 13Z" fill="white" />
                                                <path d="M9.99979 0H8.00216C7.16883 0 6.50098 0.674091 6.50098 1.50117V3.49941C6.50098 4.33177 7.16883 5 8.00216 5H9.99979C10.8272 5 11.501 4.33177 11.501 3.49941V1.50117C11.501 0.674091 10.8272 0 9.99979 0Z" fill="white" />
                                                <path d="M9.99979 6.49805H8.00216C7.16883 6.49805 6.50098 7.17214 6.50098 7.99922V9.99746C6.50098 10.8298 7.16883 11.498 8.00216 11.498H9.99979C10.8272 11.498 11.501 10.8298 11.501 9.99746V7.99922C11.501 7.17214 10.8272 6.49805 9.99979 6.49805Z" fill="white" />
                                                <path d="M9.99979 13H8.00216C7.16883 13 6.50098 13.6741 6.50098 14.5012V16.4994C6.50098 17.3318 7.16883 18 8.00216 18H9.99979C10.8272 18 11.501 17.3318 11.501 16.4994V14.5012C11.501 13.6741 10.8272 13 9.99979 13Z" fill="white" />
                                                <path d="M16.4988 0H14.5012C13.6678 0 13 0.674091 13 1.50117V3.49941C13 4.33177 13.6678 5 14.5012 5H16.4988C17.3262 5 18 4.33177 18 3.49941V1.50117C18 0.674091 17.3262 0 16.4988 0Z" fill="white" />
                                                <path d="M16.4988 6.5H14.5012C13.6678 6.5 13 7.17409 13 8.00117V9.99941C13 10.8318 13.6678 11.5 14.5012 11.5H16.4988C17.3262 11.5 18 10.8318 18 9.99941V8.00117C18 7.17409 17.3262 6.5 16.4988 6.5Z" fill="white" />
                                                <path d="M16.4988 13H14.5012C13.6678 13 13 13.6741 13 14.5012V16.4994C13 17.3318 13.6678 18 14.5012 18H16.4988C17.3262 18 18 17.3318 18 16.4994V14.5012C18 13.6741 17.3262 13 16.4988 13Z" fill="white" />
                                            </svg>
                                            </Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="tf-explore-sidebar-wrap style-2">
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">EVOLs #6905</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author31.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Astrid Swanson</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product23.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">FatPens#123</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author14.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Oliver Shaw</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product14.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">FAJC #2405</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author15.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Celeste Turner</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product15.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">Azuka Ape #3..</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author32.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Angela Watkins</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product16.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">Hybrid Ape#721</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author1.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Violet Wells </Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product17.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">Okay Apes #6811</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author20.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Tyler Meskill</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product18.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">FAJC #2553</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author17.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Nicholas Reese</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product24.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">EtherBear #2098</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author19.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Roberta Nash</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product25.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">Azuka Ape #3...</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author17.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Randolph Tyler</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product19.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">BitFox #4538</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author1.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Harley Hines</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product20.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">S'PEOPLE#999</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author15.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Ella Kim</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product21.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sc-product style2">
                                        <div className="top">
                                            <Link href="/item-details" className="tag">NFTRex #2746</Link>
                                            <Wishlist />
                                        </div>
                                        <div className="bottom">
                                            <div className="details-product">
                                                <div className="author">
                                                    <div className="avatar">
                                                        <img src="/assets/images/author/author14.png" alt="images" />
                                                    </div>
                                                    <div className="content">
                                                        <div className="position">Creator</div>
                                                        <div className="name"> <Link href="#">Damian Barlow</Link></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="features">
                                            <div className="product-media">
                                                <img src="/assets/images/product/product22.jpg" alt="images" />
                                            </div>
                                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                        </div>
                                        <div className="bottom-style2">
                                            <div className="price">
                                                <div className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></div>
                                                <div className="content">
                                                    <div className="name">ETH</div>
                                                    <div className="cash">0.0041</div>
                                                </div>
                                            </div>
                                            <div className="product-button">
                                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> Purchase</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="btn-loadmore ">
                                    <Link href="#" className="tf-button loadmore">Load More</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </Layout>
        </>
    )
}