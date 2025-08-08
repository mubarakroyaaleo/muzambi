'use client'

import Link from "next/link"
import { TypeAnimation } from "react-type-animation"
export default function BannerCreate4() {
    return (
        <>

            <section className="tf-section tf-banner-create banner2 style2 slide">
                <div className="tf-container">
                    <div className="row vertical-middle">
                        <div className="col-md-6">
                            <div className="content-banner">
                                <h2 className="wow fadeInUp">Creat and Sell <br />
                                    Your NFTs with  <span className="animationtext clip">
                                        <TypeAnimation
                                            sequence={[
                                                // Same substring at the start will only be typed out once, initially
                                                ' SEA',
                                                1000, // wait 1s before replacing "Mice" with "Hamsters"
                                                ' NFT',
                                                1000,
                                                ' BINA',
                                                1000,
                                            ]}
                                            wrapper="span"
                                            speed={50}
                                            style={{ display: 'inline-block', marginLeft: "15px" }}
                                            repeat={Infinity}
                                            className="cd-words-wrapper ms-3">
                                        </TypeAnimation>
                                    </span>  </h2>
                                <p className="wow fadeInUp">Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet </p>
                                <div className="group-btn wow fadeInUp">
                                    <Link href="/add-NFT" className="tf-button style-2 btn-1">Creat Item</Link>
                                    <Link href="/live-auction" className="tf-button style-3 btn-2">Discover more</Link>
                                </div>
                                <div className="star1 ani3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={202} height={202} viewBox="0 0 202 202" fill="none">
                                        <g opacity="0.7" filter="url(#filter0_f_1_100)">
                                            <circle cx="100.767" cy="100.766" r="75.5" transform="rotate(25.6898 100.767 100.766)" fill="url(#paint0_linear_1_100)" fillOpacity="0.6" />
                                        </g>
                                        <path d="M161.5 94L167.847 112.248L185 119L167.847 125.752L161.5 144L155.153 125.752L138 119L155.153 112.248L161.5 94Z" fill="url(#paint1_linear_1_100)" />
                                        <defs>
                                            <filter id="filter0_f_1_100" x="5.2495" y="5.24892" width="191.035" height="191.035" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                                <feFlood floodOpacity={0} result="BackgroundImageFix" />
                                                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                                <feGaussianBlur stdDeviation={10} result="effect1_foregroundBlur_1_100" />
                                            </filter>
                                            <linearGradient id="paint0_linear_1_100" x1="41.0879" y1="148.696" x2="150.232" y2="164.451" gradientUnits="userSpaceOnUse">
                                                <stop offset="0.0989583" stopColor="#F064F3" stopOpacity="0.9" />
                                                <stop offset="0.760417" stopColor="#CB40CE" stopOpacity="0.1" />
                                            </linearGradient>
                                            <linearGradient id="paint1_linear_1_100" x1="161.5" y1={94} x2="161.5" y2={144} gradientUnits="userSpaceOnUse">
                                                <stop offset={0} stopColor="#F738FB" />
                                                <stop offset={1} stopColor="#3749E9" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                                <div className="star2 ani3">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={47} height={50} viewBox="0 0 47 50" fill="none">
                                        <path d="M23.4994 0L29.8465 18.2477L46.9994 25L29.8465 31.7523L23.4994 50L17.1523 31.7523L-0.000610352 25L17.1523 18.2477L23.4994 0Z" fill="url(#paint0_linear_0_6)" />
                                        <defs>
                                            <linearGradient id="paint0_linear_0_6" x1="23.4994" y1={0} x2="23.4994" y2={50} gradientUnits="userSpaceOnUse">
                                                <stop offset={0} stopColor="#F738FB" />
                                                <stop offset={1} stopColor="#3749E9" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div className="content-slide">
                            <div className="swiper-container swiper mySwiper swiper-h">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="swiper mySwiper1 swiper-v">
                                            <div className="swiper-wrapper">
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl1.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl2.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl3.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl4.jpg" alt="Image" /></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="swiper-container swiper mySwiper swiper-h">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="swiper mySwiper2 swiper-v">
                                            <div className="swiper-wrapper">
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl4.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl5.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl6.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl7.jpg" alt="Image" /></div>
                                            </div>
                                            <div className="swiper-pagination" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="swiper-container swiper mySwiper swiper-h">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="swiper mySwiper1 swiper-v">
                                            <div className="swiper-wrapper">
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl7.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl8.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl9.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl10.jpg" alt="Image" /></div>
                                            </div>
                                            <div className="swiper-pagination" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="swiper-container swiper mySwiper swiper-h end">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="swiper mySwiper2 swiper-v">
                                            <div className="swiper-wrapper">
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl10.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl8.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl2.jpg" alt="Image" /></div>
                                                <div className="swiper-slide"><img src="/assets/images/itemslide/sl1.jpg" alt="Image" /></div>
                                            </div>
                                            <div className="swiper-pagination" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
