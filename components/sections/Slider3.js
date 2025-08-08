'use client'
import { useState } from 'react'
import { TypeAnimation } from 'react-type-animation'
import 'swiper/css/free-mode'
import 'swiper/css/thumbs'
import { Autoplay, EffectCoverflow, FreeMode, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import Link from "next/link"
export default function Slider3() {
    const [thumbsSwiper, setThumbsSwiper] = useState(null)

    // Swiper options for the main slider
    const mainSwiperOptions = {
        loop: true,
        effect: 'fade',
        speed: 1000,
        slidesPerView: 1,
        spaceBetween: 0,
        thumbs: { swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null },
        modules: [Autoplay, Pagination, Navigation, FreeMode, EffectCoverflow],
        className: "mySwiper2"
    }

    // Swiper options for the thumbnail slider
    const thumbnailSwiperOptions = {
        loop: true,
        autoplay: {
            delay: 5000,
        },
        speed: 1000,
        spaceBetween: 0,
        slidesPerView: 3,
        centeredSlides: true,
        effect: "coverflow",
        coverflowEffect: {
            rotate: -15,
            stretch: 0,
            depth: 300,
            modifier: 1,
            slideShadows: false,
        },
        freeMode: true,
        // watchSlidesProgress: true,
        modules: [Autoplay, Pagination, Navigation, FreeMode, EffectCoverflow],

        navigation: {
            clickable: true,
            nextEl: ".button-slide-home-3-next",
            prevEl: ".button-slide-home-3-prev",
        },
    }
    return (
        <>

            <section className="tf-slider">
                <div className="tf-container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="swiper-container slider-home-3 ">
                                <div className="slider-thump">
                                    <Swiper {...thumbnailSwiperOptions} className="swiper-wrapper">
                                        <SwiperSlide>
                                            <img src="/assets/images/slider/slider-product-1.jpg" alt="image" />
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <img src="/assets/images/slider/slider-product-3.jpg" alt="image" />
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <img src="/assets/images/slider/slider-product-4.jpg" alt="image" />
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <img src="/assets/images/slider/slider-product-5.jpg" alt="image" />
                                        </SwiperSlide>
                                        <SwiperSlide>
                                            <img src="/assets/images/slider/slider-product-2.jpg" alt="image" />
                                        </SwiperSlide>
                                    </Swiper>
                                </div>
                                <Swiper {...mainSwiperOptions} className="swiper-wrapper">
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-slider-item style-3">
                                                <div className="content-inner">
                                                    <img src="/assets/images/slider/slider-12.png" alt="Image" className="img-star star-1 " />
                                                    <img src="/assets/images/slider/slider-13.png" alt="Image" className="img-star star-2 " />
                                                    <img src="/assets/images/slider/slider-14.png" alt="Image" className="img-star star-3 " />
                                                    <img src="/assets/images/slider/slider-15.png" alt="Image" className="img-star star-4 " />
                                                    <h1 className="heading ">
                                                        Create, Grow and Scale Your Brand <span className="animationtext clip">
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
                                                    <p className="sub-heading ">Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Integer Nec Odio. Praesent Libero. Sed Cursus Ante Dapibus Diam.</p>
                                                    <div className="btn-slider  ">
                                                        <Link href="/explore-banner" className="tf-button style-6">Explore now</Link>
                                                        <Link href="/add-NFT" className="tf-button style-7">Creat</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-slider-item style-3">
                                                <div className="content-inner">
                                                    <img src="/assets/images/slider/slider-12.png" alt="Image" className="img-star star-1 " />
                                                    <img src="/assets/images/slider/slider-13.png" alt="Image" className="img-star star-2 " />
                                                    <img src="/assets/images/slider/slider-14.png" alt="Image" className="img-star star-3 " />
                                                    <img src="/assets/images/slider/slider-15.png" alt="Image" className="img-star star-4 " />
                                                    <h1 className="heading ">
                                                        Create, Grow and Scale Your Brand <span className="animationtext clip">
                                                            <TypeAnimation
                                                                sequence={[
                                                                    // Same substring at the start will only be typed out once, initially
                                                                    ' BINABOX',
                                                                    1000, // wait 1s before replacing "Mice" with "Hamsters"
                                                                    ' NFTBOX',
                                                                    1000,
                                                                    ' BOXNFT',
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
                                                    <p className="sub-heading ">Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Integer Nec Odio. Praesent Libero. Sed Cursus Ante Dapibus Diam.</p>
                                                    <div className="btn-slider ">
                                                        <Link href="/explore-banner" className="tf-button style-6">Explore now</Link>
                                                        <Link href="/add-NFT" className="tf-button style-7">Creat</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-slider-item style-3">
                                                <div className="content-inner">
                                                    <img src="/assets/images/slider/slider-12.png" alt="Image" className="img-star star-1 " />
                                                    <img src="/assets/images/slider/slider-13.png" alt="Image" className="img-star star-2 " />
                                                    <img src="/assets/images/slider/slider-14.png" alt="Image" className="img-star star-3 " />
                                                    <img src="/assets/images/slider/slider-15.png" alt="Image" className="img-star star-4 " />
                                                    <h1 className="heading ">
                                                        Create, Grow and Scale Your Brand <span className="animationtext clip">
                                                            <TypeAnimation
                                                                sequence={[
                                                                    // Same substring at the start will only be typed out once, initially
                                                                    ' BINABOX',
                                                                    1000, // wait 1s before replacing "Mice" with "Hamsters"
                                                                    ' NFTBOX',
                                                                    1000,
                                                                    ' BOXNFT',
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
                                                    <p className="sub-heading ">Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Integer Nec Odio. Praesent Libero. Sed Cursus Ante Dapibus Diam.</p>
                                                    <div className="btn-slider ">
                                                        <Link href="/explore-banner" className="tf-button style-6">Explore now</Link>
                                                        <Link href="/add-NFT" className="tf-button style-7">Creat</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-slider-item style-3">
                                                <div className="content-inner">
                                                    <img src="/assets/images/slider/slider-12.png" alt="Image" className="img-star star-1 " />
                                                    <img src="/assets/images/slider/slider-13.png" alt="Image" className="img-star star-2 " />
                                                    <img src="/assets/images/slider/slider-14.png" alt="Image" className="img-star star-3 " />
                                                    <img src="/assets/images/slider/slider-15.png" alt="Image" className="img-star star-4 " />
                                                    <h1 className="heading ">
                                                        Create, Grow and Scale Your Brand <span className="animationtext clip">
                                                            <TypeAnimation
                                                                sequence={[
                                                                    // Same substring at the start will only be typed out once, initially
                                                                    ' BINABOX',
                                                                    1000, // wait 1s before replacing "Mice" with "Hamsters"
                                                                    ' NFTBOX',
                                                                    1000,
                                                                    ' BOXNFT',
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
                                                    <p className="sub-heading ">Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Integer Nec Odio. Praesent Libero. Sed Cursus Ante Dapibus Diam.</p>
                                                    <div className="btn-slider ">
                                                        <Link href="/explore-banner" className="tf-button style-6">Explore now</Link>
                                                        <Link href="/add-NFT" className="tf-button style-7">Creat</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-slider-item style-3">
                                                <div className="content-inner">
                                                    <img src="/assets/images/slider/slider-12.png" alt="Image" className="img-star star-1 " />
                                                    <img src="/assets/images/slider/slider-13.png" alt="Image" className="img-star star-2 " />
                                                    <img src="/assets/images/slider/slider-14.png" alt="Image" className="img-star star-3 " />
                                                    <img src="/assets/images/slider/slider-15.png" alt="Image" className="img-star star-4 " />
                                                    <h1 className="heading ">
                                                        Create, Grow and Scale Your Brand <span className="animationtext clip">
                                                            <TypeAnimation
                                                                sequence={[
                                                                    // Same substring at the start will only be typed out once, initially
                                                                    ' BINABOX',
                                                                    1000, // wait 1s before replacing "Mice" with "Hamsters"
                                                                    ' NFTBOX',
                                                                    1000,
                                                                    ' BOXNFT',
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
                                                    <p className="sub-heading ">Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Integer Nec Odio. Praesent Libero. Sed Cursus Ante Dapibus Diam.</p>
                                                    <div className="btn-slider ">
                                                        <Link href="/explore-banner" className="tf-button style-6">Explore now</Link>
                                                        <Link href="/add-NFT" className="tf-button style-7">Creat</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                            <div className="swiper-button-next button-slide-home-3-next" />
                            <div className="swiper-button-prev button-slide-home-3-prev" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
