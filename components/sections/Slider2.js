'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
}


import Link from "next/link"
export default function Slider2() {
    return (
        <>

            <section className="tf-slider">
                <div className="tf-container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="swiper-container slider-home ">
                                <Swiper {...swiperOptions} className="swiper-wrapper">
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-slider-item style-2">
                                                <div className="content-inner">
                                                    <h1 className="heading">
                                                        Defind, Coll<span>ect</span> and Sell Sup<span>er</span> Rate NFT
                                                        <img src="/assets/images/slider/bg-slider-3.png" alt="Image" />
                                                    </h1>
                                                    <p className="sub-heading">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
                                                    <div className="btn-slider ">
                                                        <Link href="/explore-banner" className="tf-button style-2">Explore now</Link>
                                                        <Link href="/add-NFT" className="tf-button style-3">Creat</Link>
                                                    </div>
                                                </div>
                                                <div className="image">
                                                    <div className="sc-product style3 ">
                                                        <div className="features">
                                                            <div className="product-media">
                                                                <img src="/assets/images/product/product26.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                        <div className="content">
                                                            <div className="profile-author">
                                                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                                                            </div>
                                                            <div className="details-product">
                                                                <div className="title"> <Link href="/item-details">“The Monkey sad ”</Link> </div>
                                                                <div className="creator"> <Link href="#">@SolvadorDali</Link> </div>
                                                            </div>
                                                            <div className="price">
                                                                <div className="subtitle">Current bid</div>
                                                                <div className="cash">1.56wETH</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <img src="/assets/images/slider/bg-slider-4.png" alt="Image" className="img-slider-2" />
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
