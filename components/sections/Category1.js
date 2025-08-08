'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    navigation: {
        clickable: true,
        nextEl: ".button-product-category-next",
        prevEl: ".button-product-category-prev",
    },
    breakpoints: {
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        992: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
    },
}
import Link from "next/link"

export default function Category1() {
    return (
        <>

            <section className="tf-section tf-category">
                <div className="tf-container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="tf-heading mb40 wow fadeInUp">
                                <h4 className="heading">All Categories</h4>
                            </div>
                        </div>
                        <div className="col-md-12 wow fadeInUp">
                            <div className="swiper-container product-category ">
                                <Swiper {...swiperOptions} className="swiper-wrapper">
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-product-category">
                                                <img src="/assets/images/product-category/product-category-1.jpg" alt="Image" />
                                                <div className="category"><Link href="#">Digital art</Link></div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-product-category">
                                                <img src="/assets/images/product-category/product-category-2.jpg" alt="Image" />
                                                <div className="category"><Link href="#">Style</Link></div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-product-category">
                                                <img src="/assets/images/product-category/product-category-3.jpg" alt="Image" />
                                                <div className="category"><Link href="#">Music</Link></div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-product-category">
                                                <img src="/assets/images/product-category/product-category-4.jpg" alt="Image" />
                                                <div className="category"><Link href="#">Sport</Link></div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-product-category">
                                                <img src="/assets/images/product-category/product-category-1.jpg" alt="Image" />
                                                <div className="category"><Link href="#">Digital art</Link></div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-product-category">
                                                <img src="/assets/images/product-category/product-category-2.jpg" alt="Image" />
                                                <div className="category"><Link href="#">Style</Link></div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                            <div className="swiper-button-next button-product-category-next" />
                            <div className="swiper-button-prev button-product-category-prev" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
