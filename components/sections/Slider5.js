'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
}
const swiperOptions2 = {
    modules: [Autoplay, Pagination, Navigation],
    loop: false,
    slidesPerView: 1,
    navigation: {
        clickable: true,
        nextEl: ".btn-card-product-next",
        prevEl: ".btn-card-product-prev",
    },
}

import Link from "next/link"
import { TypeAnimation } from "react-type-animation"
import CountDownTime from "../elements/CountDownTime"
export default function Slider5() {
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
                                            <div className="tf-slider-item style-5">
                                                <div className="content-inner">
                                                    <img src="/assets/images/slider/slider-8.png" alt="Image" className="img-star star-1 ani4" />
                                                    <img src="/assets/images/slider/slider-9.png" alt="Image" className="img-star star-2 ani5" />
                                                    <img src="/assets/images/slider/slider-10.png" alt="Image" className="img-star star-3 ani4" />
                                                    <img src="/assets/images/slider/slider-11.png" alt="Image" className="img-star star-4 ani5" />
                                                    <h1 className="heading">
                                                        Create, Grow and Scale Your Brand
                                                        <span className="animationtext clip">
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
                                                        </span>
                                                    </h1>
                                                    <h1 className="heading text-ani">
                                                    </h1>
                                                    <p className="sub-heading">Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Integer Nec Odio. Praesent Libero. Sed Cursus Ante Dapibus Diam.</p>
                                                    <div className="btn-slider ">
                                                        <Link href="/explore-banner" className="tf-button">Explore now </Link>
                                                        <Link href="/add-NFT" className="tf-button style-2">Creat</Link>
                                                    </div>
                                                </div>
                                                <div className="image">
                                                    <div className="img-slider"><img src="/assets/images/slider/slider-6.png" alt="Image" /></div>
                                                    <div className="swiper-container slider-card-product">
                                                        <Swiper {...swiperOptions2} className="swiper-wrapper">
                                                            <SwiperSlide>
                                                                <div className="card-product">
                                                                    <h4>Banana #2442</h4>
                                                                    <p className="cate">Limitted Edittion</p>
                                                                    <div className="infor-author">
                                                                        <img src="/assets/images/slider/slider-7.png" alt="Image" />
                                                                        <div className="infor">
                                                                            <p>creator</p>
                                                                            <h6 className="name">@Grient Phahn</h6>
                                                                        </div>
                                                                    </div>
                                                                    <div className="infor-price">
                                                                        <div className="curent-bid">
                                                                            <p>Current Bid</p>
                                                                            <div className="price">
                                                                                <div className="icon"><i className="fab fa-ethereum" /></div>
                                                                                <p>5 ETH</p>
                                                                            </div>
                                                                        </div>
                                                                        <div className="countdown style-4">
                                                                            <p>Audition end in</p>
                                                                            <CountDownTime style={2} />
                                                                        </div>
                                                                    </div>
                                                                    <div className="btn-button">
                                                                        <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button style-2">Place bid </Link>
                                                                        <Link href="/item-details" className="tf-button style-3">View Details</Link>
                                                                    </div>
                                                                </div>
                                                            </SwiperSlide>
                                                            <SwiperSlide>
                                                                <div className="card-product">
                                                                    <h4>Banana #2442</h4>
                                                                    <p className="cate">Limitted Edittion</p>
                                                                    <div className="infor-author">
                                                                        <img src="/assets/images/slider/slider-7.png" alt="Image" />
                                                                        <div className="infor">
                                                                            <p>creator</p>
                                                                            <h6 className="name">@Grient Phahn</h6>
                                                                        </div>
                                                                    </div>
                                                                    <div className="infor-price">
                                                                        <div className="curent-bid">
                                                                            <p>Current Bid</p>
                                                                            <div className="price">
                                                                                <div className="icon"><i className="fab fa-ethereum" /></div>
                                                                                <p>5 ETH</p>
                                                                            </div>
                                                                        </div>
                                                                        <div className="countdown style-4">
                                                                            <p>Audition end in</p>
                                                                            <CountDownTime style={2} />
                                                                        </div>
                                                                    </div>
                                                                    <div className="btn-button">
                                                                        <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button style-2">Place bid </Link>
                                                                        <Link href="/item-details" className="tf-button style-3">View Details</Link>
                                                                    </div>
                                                                </div>
                                                            </SwiperSlide>
                                                            <SwiperSlide>
                                                                <div className="card-product">
                                                                    <h4>Banana #2442</h4>
                                                                    <p className="cate">Limitted Edittion</p>
                                                                    <div className="infor-author">
                                                                        <img src="/assets/images/slider/slider-7.png" alt="Image" />
                                                                        <div className="infor">
                                                                            <p>creator</p>
                                                                            <h6 className="name">@Grient Phahn</h6>
                                                                        </div>
                                                                    </div>
                                                                    <div className="infor-price">
                                                                        <div className="curent-bid">
                                                                            <p>Current Bid</p>
                                                                            <div className="price">
                                                                                <div className="icon"><i className="fab fa-ethereum" /></div>
                                                                                <p>5 ETH</p>
                                                                            </div>
                                                                        </div>
                                                                        <div className="countdown style-4">
                                                                            <p>Audition end in</p>
                                                                            <CountDownTime style={2} />
                                                                        </div>
                                                                    </div>
                                                                    <div className="btn-button">
                                                                        <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button style-2">Place bid </Link>
                                                                        <Link href="/item-details" className="tf-button style-3">View Details</Link>
                                                                    </div>
                                                                </div>
                                                            </SwiperSlide>
                                                        </Swiper>
                                                        <div className="swiper-button-next btn-card-product-next" />
                                                        <div className="swiper-button-prev btn-card-product-prev" />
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
