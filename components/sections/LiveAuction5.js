

'use client'
import Link from "next/link"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import CountDownTime from "../elements/CountDownTime"
import Wishlist from "../elements/Wishlist"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    navigation: {
        clickable: true,
        nextEl: ".button-live-auction-next",
        prevEl: ".button-live-auction-prev",
    },
    pagination: {
        el: ".swiper-pagination-live-auction",
        clickable: true,
    },
    loop: true,
    breakpoints: {
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        992: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
    },
}
export default function LiveAuction5() {
    return (
        <>

            <section className="tf-section tf-live-auction">
                <div className="tf-container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="tf-heading style-4 mb40 wow fadeInUp">
                                <h3 className="heading">Live Auction</h3>
                                <Link className="button" href="/live-auction">EXPLORE MORE </Link>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="swiper-container live-auction visible wow fadeInUp">
                                <Swiper {...swiperOptions} className="swiper-wrapper ">
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1">
                                                <div className="top">
                                                    <Link href="/item-details" className="tag">Giulia Glur #32</Link>
                                                    <Wishlist />
                                                </div>
                                                <div className="features">
                                                    <div className="product-media">
                                                        <img src="/assets/images/product/product69.jpg" alt="images" />
                                                    </div>
                                                    <div className="featured-countdown">
                                                        <CountDownTime />
                                                    </div>
                                                    <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                                    <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                                </div>
                                                <div className="bottom">
                                                    <div className="details-product">
                                                        <div className="author">
                                                            <div className="avatar">
                                                                <img src="/assets/images/author/author1.png" alt="images" />
                                                            </div>
                                                            <div className="content">
                                                                <div className="position">Creator</div>
                                                                <div className="name"> <Link href="#">Magnus Perry</Link></div>
                                                            </div>
                                                        </div>
                                                        <div className="current-bid">
                                                            <div className="subtitle">Current bid</div>
                                                            <div className="price">
                                                                <span className="cash">5 ETH</span><span className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="product-button">
                                                        <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> <span className="icon-btn-product" /> Place Bid</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1">
                                                <div className="top">
                                                    <Link href="/item-details" className="tag">Giulia Glur #32</Link>
                                                    <Wishlist />
                                                </div>
                                                <div className="features">
                                                    <div className="product-media">
                                                        <img src="/assets/images/product/product70.jpg" alt="images" />
                                                    </div>
                                                    <div className="featured-countdown">
                                                        <CountDownTime />
                                                    </div>
                                                    <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                                    <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                                </div>
                                                <div className="bottom">
                                                    <div className="details-product">
                                                        <div className="author">
                                                            <div className="avatar">
                                                                <img src="/assets/images/author/author14.png" alt="images" />
                                                            </div>
                                                            <div className="content">
                                                                <div className="position">Creator</div>
                                                                <div className="name"> <Link href="#">Frederick Dixon</Link></div>
                                                            </div>
                                                        </div>
                                                        <div className="current-bid">
                                                            <div className="subtitle">Current bid</div>
                                                            <div className="price">
                                                                <span className="cash">5 ETH</span><span className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="product-button">
                                                        <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> <span className="icon-btn-product" /> Place Bid</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1">
                                                <div className="top">
                                                    <Link href="/item-details" className="tag">Archetype #588</Link>
                                                    <Wishlist />
                                                </div>
                                                <div className="features">
                                                    <div className="product-media">
                                                        <img src="/assets/images/product/product71.jpg" alt="images" />
                                                    </div>
                                                    <div className="featured-countdown">
                                                        <CountDownTime />
                                                    </div>
                                                    <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                                    <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                                </div>
                                                <div className="bottom">
                                                    <div className="details-product">
                                                        <div className="author">
                                                            <div className="avatar">
                                                                <img src="/assets/images/author/author15.png" alt="images" />
                                                            </div>
                                                            <div className="content">
                                                                <div className="position">Creator</div>
                                                                <div className="name"> <Link href="#">Theo Watts</Link></div>
                                                            </div>
                                                        </div>
                                                        <div className="current-bid">
                                                            <div className="subtitle">Current bid</div>
                                                            <div className="price">
                                                                <span className="cash">5 ETH</span><span className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="product-button">
                                                        <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> <span className="icon-btn-product" /> Place Bid</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1">
                                                <div className="top">
                                                    <Link href="/item-details" className="tag">3DPunks #070</Link>
                                                    <Wishlist />
                                                </div>
                                                <div className="features">
                                                    <div className="product-media">
                                                        <img src="/assets/images/product/product72.jpg" alt="images" />
                                                    </div>
                                                    <div className="featured-countdown">
                                                        <CountDownTime />
                                                    </div>
                                                    <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                                    <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                                </div>
                                                <div className="bottom">
                                                    <div className="details-product">
                                                        <div className="author">
                                                            <div className="avatar">
                                                                <img src="/assets/images/author/author16.png" alt="images" />
                                                            </div>
                                                            <div className="content">
                                                                <div className="position">Creator</div>
                                                                <div className="name"> <Link href="#">Neville Gutierrez</Link></div>
                                                            </div>
                                                        </div>
                                                        <div className="current-bid">
                                                            <div className="subtitle">Current bid</div>
                                                            <div className="price">
                                                                <span className="cash">5 ETH</span><span className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="product-button">
                                                        <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> <span className="icon-btn-product" /> Place Bid</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1">
                                                <div className="top">
                                                    <Link href="/item-details" className="tag">Angelic Nyan Cat</Link>
                                                    <Wishlist />
                                                </div>
                                                <div className="features">
                                                    <div className="product-media">
                                                        <img src="/assets/images/product/product73.jpg" alt="images" />
                                                    </div>
                                                    <div className="featured-countdown">
                                                        <CountDownTime />
                                                    </div>
                                                    <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                                    <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                                </div>
                                                <div className="bottom">
                                                    <div className="details-product">
                                                        <div className="author">
                                                            <div className="avatar">
                                                                <img src="/assets/images/author/author17.png" alt="images" />
                                                            </div>
                                                            <div className="content">
                                                                <div className="position">Creator</div>
                                                                <div className="name"> <Link href="#">Frederick Dixon</Link></div>
                                                            </div>
                                                        </div>
                                                        <div className="current-bid">
                                                            <div className="subtitle">Current bid</div>
                                                            <div className="price">
                                                                <span className="cash">5 ETH</span><span className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="product-button">
                                                        <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> <span className="icon-btn-product" /> Place Bid</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1">
                                                <div className="top">
                                                    <Link href="/item-details" className="tag">Sweet Baby #1</Link>
                                                    <Wishlist />
                                                </div>
                                                <div className="features">
                                                    <div className="product-media">
                                                        <img src="/assets/images/product/product68.jpg" alt="images" />
                                                    </div>
                                                    <div className="featured-countdown">
                                                        <CountDownTime />
                                                    </div>
                                                    <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                                                    <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                                                </div>
                                                <div className="bottom">
                                                    <div className="details-product">
                                                        <div className="author">
                                                            <div className="avatar">
                                                                <img src="/assets/images/author/author1.png" alt="images" />
                                                            </div>
                                                            <div className="content">
                                                                <div className="position">Creator</div>
                                                                <div className="name"> <Link href="#">Stephan Neal</Link></div>
                                                            </div>
                                                        </div>
                                                        <div className="current-bid">
                                                            <div className="subtitle">Current bid</div>
                                                            <div className="price">
                                                                <span className="cash">5 ETH</span><span className="icon"><img src="/assets/images/icon/ethe.svg" alt="images" /></span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="product-button">
                                                        <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> <span className="icon-btn-product" /> Place Bid</Link>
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
