
'use client'
import Link from "next/link"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import Wishlist from "../elements/Wishlist"

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    loop: true,
    autoplay: {
        waitForTransition: false,
        delay: 0,
    },
    slidesPerView: 1,
    spaceBetween: 30,
    speed: 7000,
    navigation: false,
    breakpoints: {
        767: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        992: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1200: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    },
}
export default function TopCollection4() {
    return (
        <>

            <section className="tf-section tf-top-collection tf-filter">
                <div className="tf-container">
                    <div className="row ">
                        <div className="col-md-12">
                            <div className="tf-heading style-3 mb28 wow fadeInUp">
                                <h3 className="heading">Top Collection</h3>
                                <p className="sub-heading">The most well-known Collection - Based on the last 30 days</p>
                            </div>
                        </div>
                        {/* <div className="col-md-12">
                            <div className="top-menu wow fadeInUp">
                                <ul className="filter-menu">
                                    <li className="active"><Link href="#" data-filter=".3d">3D MODEL</Link></li>
                                    <li><Link href="#" data-filter=".anime">ANIME/MANGA</Link></li>
                                    <li><Link href="#" data-filter=".cyber">CYBER PUNK</Link></li>
                                    <li><Link href="#" data-filter=".pixel">PIXEL ART </Link></li>
                                    <li><Link href="#" data-filter=".music">MUSIC </Link></li>
                                    <li><Link href="#" data-filter=".abstract">ABSTRACT </Link></li>
                                    <li><Link href="#" data-filter=".2d">2D ARTS </Link></li>
                                </ul>
                                <select className="custom-select" id="item-category-select">
                                    <option value="recently_listed">Recently Listed</option>
                                    <option value="recently_created" selected>Recently Created</option>
                                    <option value="recently_sold">Recently Sold</option>
                                    <option value="recently_received">Recently Received</option>
                                    <option value="recently_soon">Recently Soon</option>
                                    <option value="recently_low_to_high">Recently Low to High</option>
                                    <option value="recently_last_sale">Recently Last Sale</option>
                                    <option value="oldest">Oldest</option>
                                </select>
                            </div>
                        </div> */}
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="swiper-container collection-over wow fadeInUp">
                                <Swiper {...swiperOptions} className="swiper-wrapper">
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection21.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection22.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection23.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection24.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection25.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection26.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection27.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection28.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection29.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection30.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection31.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection26.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection27.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection28.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection29.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection24.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection25.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection26.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="swiper-container collection-over wow fadeInUp">
                                <Swiper {...swiperOptions} className="swiper-wrapper">
                                    <SwiperSlide data-swiper-autoplay={5000}>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection49.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection50.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection51.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection52.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection53.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection54.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection55.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection56.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection57.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection60.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection58.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection59.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection27.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection28.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection29.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>{/* item*/}
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="slider-item">
                                            <div className="sc-product style1 collection collection2">
                                                <div className="top">
                                                    <div className="content">
                                                        <div className="author-cl">
                                                            <img src="/assets/images/author/author-cl.jpg" alt="images" />
                                                        </div>
                                                        <div className="inner">
                                                            <Link href="#" className="name">SweetGirlofCandy</Link>
                                                            <div className="create">created by <Link href="#">MariaBrownie@1123</Link></div>
                                                        </div>
                                                    </div>
                                                    <Wishlist />
                                                </div>
                                                <Link href="#">
                                                    <div className="thumb-collection">
                                                        <div className="left-thumb">
                                                            <img src="/assets/images/collection/collection24.jpg" alt="images" />
                                                        </div>
                                                        <div className="right-thumb">
                                                            <div className="top-cl">
                                                                <img src="/assets/images/collection/collection25.jpg" alt="images" />
                                                            </div>
                                                            <div className="bottom-cl">
                                                                <img src="/assets/images/collection/collection26.jpg" alt="images" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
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
