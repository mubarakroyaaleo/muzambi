'use client'
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
}

import Link from "next/link"
import CountDownTime from "../elements/CountDownTime"
export default function Slider4() {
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
                                            <div className="tf-slider-item style-4">
                                                <div className="content-inner">
                                                    <h1 style={{ color: "#054204" }} className="heading">
                                                        Create, Grow and Scale Your Brand
                                                    </h1>
                                                    <p style={{ color: "#054204" }} className="sub-heading">Turning ideas into impact with content that connects and campaigns that convert.</p>
                                                    {/* <form action="#">
                                                        <select style={{ color: "#054204" }} className="custom-select" id="item-category-select">
                                                            <option value="eth">ETH</option>
                                                            <option value="usd" selected>USD</option>
                                                        </select>

                                                        <div className="search-form">
                                                            <input type="text" placeholder="Search keyword..." required />
                                                            <Link className="btn-search" href="#"><i className="icon-fl-search-filled" /></Link>
                                                        </div>
                                                    </form> */}
                                                    <div className="btn-slider ">
                                                        <Link href="/explore-grid" className="tf-button style-2">Explore <i className="far fa-long-arrow-right" /></Link>
                                                    </div>
                                                </div>
                                                <div className="image">
                                                    <div className="ani4"><img style={{ width: "80%" }} src="/assets/images/slider/bg_slide005.png" alt="Image" /></div>
                                                    {/* <div className="card-countdown">
                                                        <h4>Auction Ending In:</h4>
                                                        <span className="js-countdown" data-timer={55555} data-labels=" ,  h , min , s " />
                                                        <CountDownTime styleCls="countdown style-3" />
                                                    </div> */}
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
