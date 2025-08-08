

'use client'
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    loop: false,
    slidesPerView: 1,
    spaceBetween: 30,
    navigation: {
        clickable: true,
        nextEl: ".button-author-next",
        prevEl: ".button-author-prev",
    },
    breakpoints: {
        767: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        992: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1200: {
            slidesPerView: 6,
            spaceBetween: 30,
        },
    },
}
import Link from "next/link"
export default function TopSeller5() {
    return (
        <>

            <section className="tf-section tf-top-seller">
                <div className="tf-container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="tf-heading mb44 wow fadeInUp">
                                <h3 className="heading">Top Creator Of Day</h3>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="swiper-container author wow fadeInUp">
                                <Swiper {...swiperOptions} className="swiper-wrapper">
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-author style-4">
                                                <img src="/assets/images/author/author25.png" alt="Image" />
                                                <div className="title">
                                                    <Link href="#">Wren Clark</Link>
                                                </div>
                                                <div className="price">
                                                    <div className="icon">
                                                        <div className="number-icon">1</div>
                                                        <svg width={30} height={30} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M15 0L18.6619 3.72998L23.8168 2.86475L24.5869 8.03475L29.2658 10.3647L26.85 15L29.2658 19.6353L24.5869 21.9653L23.8168 27.1353L18.6619 26.27L15 30L11.3381 26.27L6.18322 27.1353L5.41315 21.9653L0.734152 19.6353L3.15 15L0.734152 10.3647L5.41315 8.03475L6.18322 2.86475L11.3381 3.72998L15 0Z" fill="#3749E9" />
                                                        </svg>
                                                    </div>
                                                    <span className="price-eth">100 ETH</span>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-author style-4">
                                                <img src="/assets/images/author/author26.png" alt="Image" />
                                                <div className="title">
                                                    <Link href="#">Madge Dennis</Link>
                                                </div>
                                                <div className="price">
                                                    <div className="icon">
                                                        <div className="number-icon">2</div>
                                                        <svg width={30} height={30} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M15 0L18.6619 3.72998L23.8168 2.86475L24.5869 8.03475L29.2658 10.3647L26.85 15L29.2658 19.6353L24.5869 21.9653L23.8168 27.1353L18.6619 26.27L15 30L11.3381 26.27L6.18322 27.1353L5.41315 21.9653L0.734152 19.6353L3.15 15L0.734152 10.3647L5.41315 8.03475L6.18322 2.86475L11.3381 3.72998L15 0Z" fill="#3749E9" />
                                                        </svg>
                                                    </div>
                                                    <span className="price-eth">90 ETH</span>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-author style-4">
                                                <img src="/assets/images/author/author27.png" alt="Image" />
                                                <div className="title">
                                                    <Link href="#">Alfred Mitchell</Link>
                                                </div>
                                                <div className="price">
                                                    <div className="icon">
                                                        <div className="number-icon">3</div>
                                                        <svg width={30} height={30} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M15 0L18.6619 3.72998L23.8168 2.86475L24.5869 8.03475L29.2658 10.3647L26.85 15L29.2658 19.6353L24.5869 21.9653L23.8168 27.1353L18.6619 26.27L15 30L11.3381 26.27L6.18322 27.1353L5.41315 21.9653L0.734152 19.6353L3.15 15L0.734152 10.3647L5.41315 8.03475L6.18322 2.86475L11.3381 3.72998L15 0Z" fill="#3749E9" />
                                                        </svg>
                                                    </div>
                                                    <span className="price-eth">80 ETH</span>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-author style-4">
                                                <img src="/assets/images/author/author28.png" alt="Image" />
                                                <div className="title">
                                                    <Link href="#">Wren Clark</Link>
                                                </div>
                                                <div className="price">
                                                    <div className="icon">
                                                        <div className="number-icon">4</div>
                                                        <svg width={30} height={30} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M15 0L18.6619 3.72998L23.8168 2.86475L24.5869 8.03475L29.2658 10.3647L26.85 15L29.2658 19.6353L24.5869 21.9653L23.8168 27.1353L18.6619 26.27L15 30L11.3381 26.27L6.18322 27.1353L5.41315 21.9653L0.734152 19.6353L3.15 15L0.734152 10.3647L5.41315 8.03475L6.18322 2.86475L11.3381 3.72998L15 0Z" fill="#3749E9" />
                                                        </svg>
                                                    </div>
                                                    <span className="price-eth">70 ETH</span>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-author style-4">
                                                <img src="/assets/images/author/author29.png" alt="Image" />
                                                <div className="title">
                                                    <Link href="#">Troy Sharp</Link>
                                                </div>
                                                <div className="price">
                                                    <div className="icon">
                                                        <div className="number-icon">5</div>
                                                        <svg width={30} height={30} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M15 0L18.6619 3.72998L23.8168 2.86475L24.5869 8.03475L29.2658 10.3647L26.85 15L29.2658 19.6353L24.5869 21.9653L23.8168 27.1353L18.6619 26.27L15 30L11.3381 26.27L6.18322 27.1353L5.41315 21.9653L0.734152 19.6353L3.15 15L0.734152 10.3647L5.41315 8.03475L6.18322 2.86475L11.3381 3.72998L15 0Z" fill="#3749E9" />
                                                        </svg>
                                                    </div>
                                                    <span className="price-eth">60 ETH</span>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-author style-4">
                                                <img src="/assets/images/author/author30.png" alt="Image" />
                                                <div className="title">
                                                    <Link href="#">Len Davis</Link>
                                                </div>
                                                <div className="price">
                                                    <div className="icon">
                                                        <div className="number-icon">6</div>
                                                        <svg width={30} height={30} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M15 0L18.6619 3.72998L23.8168 2.86475L24.5869 8.03475L29.2658 10.3647L26.85 15L29.2658 19.6353L24.5869 21.9653L23.8168 27.1353L18.6619 26.27L15 30L11.3381 26.27L6.18322 27.1353L5.41315 21.9653L0.734152 19.6353L3.15 15L0.734152 10.3647L5.41315 8.03475L6.18322 2.86475L11.3381 3.72998L15 0Z" fill="#3749E9" />
                                                        </svg>
                                                    </div>
                                                    <span className="price-eth">50 ETH</span>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-author style-4">
                                                <img src="/assets/images/author/author26.png" alt="Image" />
                                                <div className="title">
                                                    <Link href="#">Madge Dennis</Link>
                                                </div>
                                                <div className="price">
                                                    <div className="icon">
                                                        <div className="number-icon">7</div>
                                                        <svg width={30} height={30} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M15 0L18.6619 3.72998L23.8168 2.86475L24.5869 8.03475L29.2658 10.3647L26.85 15L29.2658 19.6353L24.5869 21.9653L23.8168 27.1353L18.6619 26.27L15 30L11.3381 26.27L6.18322 27.1353L5.41315 21.9653L0.734152 19.6353L3.15 15L0.734152 10.3647L5.41315 8.03475L6.18322 2.86475L11.3381 3.72998L15 0Z" fill="#3749E9" />
                                                        </svg>
                                                    </div>
                                                    <span className="price-eth">90 ETH</span>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="tf-author style-4">
                                                <img src="/assets/images/author/author29.png" alt="Image" />
                                                <div className="title">
                                                    <Link href="#">Alfred Mitchell</Link>
                                                </div>
                                                <div className="price">
                                                    <div className="icon">
                                                        <div className="number-icon">8</div>
                                                        <svg width={30} height={30} viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M15 0L18.6619 3.72998L23.8168 2.86475L24.5869 8.03475L29.2658 10.3647L26.85 15L29.2658 19.6353L24.5869 21.9653L23.8168 27.1353L18.6619 26.27L15 30L11.3381 26.27L6.18322 27.1353L5.41315 21.9653L0.734152 19.6353L3.15 15L0.734152 10.3647L5.41315 8.03475L6.18322 2.86475L11.3381 3.72998L15 0Z" fill="#3749E9" />
                                                        </svg>
                                                    </div>
                                                    <span className="price-eth">90 ETH</span>
                                                </div>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                            <div className="swiper-button-next button-author-next" />
                            <div className="swiper-button-prev button-author-prev" />
                        </div>
                        <div className="col-md-12">
                            <div className="btn-loadmore mt12 wow fadeInUp">
                                <Link href="/ranking" className="tf-button style-2 loadmore">Ranking</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
