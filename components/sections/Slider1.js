'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
}

import Link from "next/link"
export default function Slider1() {
    return (
        <>

            <section className="tf-slider">
                <div className="tf-container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="swiper-container slider-home home1">
                                <Swiper {...swiperOptions} className="swiper-wrapper">
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-slider-item">
                                                <div className="content-inner">
                                                    <h1 style={{ color: "#054204" }} className="heading">
                                                        Defind, Coll<span style={{ color: "#054204" }}>ect</span> and Sell Sup<span style={{ color: "#054204" }}>er</span> Rate NFT
                                                        <img src="/assets/images/slider/bg-slider.png" alt="Image" />
                                                    </h1>
                                                    <p style={{ color: "#054204" }} className="sub-heading">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
                                                    <div className="btn-slider ">
                                                        <Link href="/explore-banner" className="tf-button style-2">Explore now</Link>
                                                        <Link href="/add-NFT" className="tf-button style-3">Creat</Link>
                                                    </div>
                                                </div>
                                                <div className="image">
                                                    <div className="img-slider-main ani5"><img src="/assets/images/slider/slider-1.jpg" alt="Image" /></div>
                                                    <img src="/assets/images/slider/slider-2.png" alt="Image" className="img-slider-2 ani4" />
                                                    <img src="/assets/images/slider/slider-3.png" alt="Image" className="img-slider-3 ani5" />
                                                    <div className="current-bid ">
                                                        <div className="title">Current bid</div>
                                                        <div className="price">1.56 wETH</div>
                                                    </div>
                                                    <div className="card-infor ani5">
                                                        <img src="/assets/images/slider/slider-4.png" alt="Image" />
                                                        <div className="inner ">
                                                            <h6 className="name">“The Monkey Sad ”</h6>
                                                            <p className="author">@SolvadorDali</p>
                                                        </div>
                                                    </div>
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
