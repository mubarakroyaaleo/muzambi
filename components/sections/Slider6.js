'use client'
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
}

import Link from "next/link"
import { TypeAnimation } from "react-type-animation"
import SliderCard from "../elements/SliderCard"
export default function Slider6() {
    return (
        <>

            <section className="tf-slider">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12">
                            <img src="/assets/images/slider/bg-slider-2.png" alt="Image" className="img-slider-1" />
                            <div className="swiper-container slider-home ">
                                <Swiper {...swiperOptions} className="swiper-wrapper">
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-slider-item style-6">
                                                <div className="content-inner">
                                                    <h1 className="heading">
                                                        Discover Best A Universe And Collect <span className="animationtext clip">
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
                                                    <p className="sub-heading">Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Integer Nec Odio. Praesent Libero. Sed </p>
                                                    <div className="btn-slider ">
                                                        <Link href="/live-auction" className="tf-button style-2">Discover now</Link>
                                                        <Link href="/add-NFT" className="tf-button style-9">Creat NFT</Link>
                                                    </div>
                                                </div>
                                                <div className="image ">
                                                    <SliderCard />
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
