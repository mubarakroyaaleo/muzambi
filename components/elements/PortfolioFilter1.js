'use client'
import Isotope from "isotope-layout"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"
import CountDownTime from "./CountDownTime"
import Wishlist from "./Wishlist"

export default function PortfolioFilter1() {
    const isotope = useRef()
    const [filterKey, setFilterKey] = useState("t3d")
    useEffect(() => {
        setTimeout(() => {
            isotope.current = new Isotope(".tf-filter-container", {
                itemSelector: ".tf-loadmore",
                // layoutMode: "tf-loadmore",
                percentPosition: true,
                masonry: {
                    columnWidth: ".tf-loadmore",
                },
                animationOptions: {
                    duration: 750,
                    easing: "linear",
                    queue: false,
                },
            })
        }, 1000)
    }, [])
    useEffect(() => {
        if (isotope.current) {
            filterKey === "*"
                ? isotope.current.arrange({ filter: `*` })
                : isotope.current.arrange({ filter: `.${filterKey}` })
        }
    }, [filterKey])
    const handleFilterKeyChange = useCallback((key) => () => {
        setFilterKey(key)
    },
        []
    )

    const activeBtn = (value) => (value === filterKey ? "active" : "")


    return (
        <>
            <div className="row ">
                <div className="col-md-12">
                    <div className="top-menu">
                        <ul className="filter-menu">
                            <li className={activeBtn("t3d")} onClick={handleFilterKeyChange("t3d")}><a data-filter=".t3d">3D MODEL</a></li>
                            <li className={activeBtn("anime")} onClick={handleFilterKeyChange("anime")}><a data-filter=".anime">ANIME/MANGA</a></li>
                            <li className={activeBtn("cyber")} onClick={handleFilterKeyChange("cyber")}><a data-filter=".cyber">CYBER PUNK</a></li>
                            <li className={activeBtn("pixel")} onClick={handleFilterKeyChange("pixel")}><a data-filter=".pixel">PIXEL ART </a></li>
                            <li className={activeBtn("music")} onClick={handleFilterKeyChange("music")}><a data-filter=".music">MUSIC </a></li>
                            <li className={activeBtn("abstract")} onClick={handleFilterKeyChange("abstract")}><a data-filter=".abstract">ABSTRACT </a></li>
                            <li className={activeBtn("art")} onClick={handleFilterKeyChange("art")}><a data-filter=".art">2d ARTS </a></li>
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
                </div>
            </div>
            <div className="row tf-filter-container">
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore t3d cyber">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Sweet Baby #1</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product4.jpg" alt="images" />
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
                                        <div className="name"> <Link href="#">Carly Webster</Link></div>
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore t3d pixel">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Avidlines #14843</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product5.jpg" alt="images" />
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
                                        <div className="name"> <Link href="#">Vera Tomlinson</Link></div>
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore t3d music">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Avidlines #14843</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product6.jpg" alt="images" />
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
                                        <div className="name"> <Link href="#">Abby Oliver</Link></div>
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore t3d art">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Chimera #977</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product7.jpg" alt="images" />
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
                                        <div className="name"> <Link href="#">Alban Harrison</Link></div>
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore t3d anime">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Chimera #977</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product9.jpg" alt="images" />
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
                                        <div className="name"> <Link href="#">Alfred Vaughn</Link></div>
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore t3d abstract">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Doodle #9972</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product10.jpg" alt="images" />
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
                                        <img src="/assets/images/author/author18.png" alt="images" />
                                    </div>
                                    <div className="content">
                                        <div className="position">Creator</div>
                                        <div className="name"> <Link href="#">Conrad Jarvis</Link></div>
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore t3d abstract">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Slow Mo #127</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product11.jpg" alt="images" />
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
                                        <img src="/assets/images/author/author19.png" alt="images" />
                                    </div>
                                    <div className="content">
                                        <div className="position">Creator</div>
                                        <div className="name"> <Link href="#">Ollie Wheatly</Link></div>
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore t3d art">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Kick Shock #1</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product12.jpg" alt="images" />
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
                                        <img src="/assets/images/author/author20.png" alt="images" />
                                    </div>
                                    <div className="content">
                                        <div className="position">Creator</div>
                                        <div className="name"> <Link href="#">Jackson Fisher</Link></div>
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore anime">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Giulia Glur #32</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product6.jpg" alt="images" />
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
                                        <img src="/assets/images/author/author21.png" alt="images" />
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore cyber">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Chimera #977</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product7.jpg" alt="images" />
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
                                        <img src="/assets/images/author/author22.png" alt="images" />
                                    </div>
                                    <div className="content">
                                        <div className="position">Creator</div>
                                        <div className="name"> <Link href="#">Jackson Fisher</Link></div>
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore pixel">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Avidlines #14843</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product8.jpg" alt="images" />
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
                                        <img src="/assets/images/author/author23.png" alt="images" />
                                    </div>
                                    <div className="content">
                                        <div className="position">Creator</div>
                                        <div className="name"> <Link href="#">Vera Tomlinson</Link></div>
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
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore music">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Giulia Glur #32</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product10.jpg" alt="images" />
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
                                        <img src="/assets/images/author/author24.png" alt="images" />
                                    </div>
                                    <div className="content">
                                        <div className="position">Creator</div>
                                        <div className="name"> <Link href="#">Conrad Jarvis</Link></div>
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
                </div>
            </div>
            <div className="col-md-12">
                <div className="btn-loadmore mt6">
                    <Link href="#" className="tf-button loadmore">Load More</Link>
                </div>
            </div>
        </>
    )
}
