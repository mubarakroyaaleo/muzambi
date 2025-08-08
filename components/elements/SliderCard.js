'use client'
import { useEffect } from 'react'
import Wishlist from './Wishlist'
import CountDownTime from './CountDownTime'
import Link from 'next/link'

const SliderCard = () => {
    useEffect(() => {
        const slider = document.querySelectorAll('.slider-card-img')
        if (slider.length) {
            slider.forEach((element) => {
                const ul = element.querySelector('ul')
                const children = ul.children
                const length = children.length

                if (length < 3) return

                const changeSlide = (index) => {
                    // Implement your slide changing logic here
                }

                Array.from(children).forEach((child) => {
                    child.addEventListener('click', () => {
                        const index = Array.from(children).indexOf(child) + 1
                        changeSlide(index)
                    })
                })

                const startAutoplay = () => {
                    // Implement your autoplay logic here
                }

                startAutoplay()
            })
        }
    }, [])

    return (
        <div className="slider-card-img">
            <ul>
                <li className="prev2">
                    <div className="sc-product style1">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product79.jpg" alt="images" />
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
                                <div className="bid">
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
                </li>
                <li className="prev1">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Giulia Glur #32</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product75.jpg" alt="images" />
                            </div>
                            <div className="featured-countdown">
                                <CountDownTime />
                            </div>
                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                        </div>
                        <div className="bottom">
                            <div className="product-button">
                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> <span className="icon-btn-product" /> Place Bid</Link>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="current">
                    <div className="sc-product style1">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product79.jpg" alt="images" />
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
                                <div className="bid">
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
                </li>
                <li className="next1">
                    <div className="sc-product style1">
                        <div className="top">
                            <Link href="/item-details" className="tag">Giulia Glur #32</Link>
                            <Wishlist />
                        </div>
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product75.jpg" alt="images" />
                            </div>
                            <div className="featured-countdown">
                                <CountDownTime />
                            </div>
                            <div className="rain-drop1"><img src="/assets/images/icon/rain1.svg" alt="images" /></div>
                            <div className="rain-drop2"><img src="/assets/images/icon/rain2.svg" alt="images" /></div>
                        </div>
                        <div className="bottom">
                            <div className="product-button">
                                <Link href="#" data-toggle="modal" data-target="#popup_bid" className="tf-button"> <span className="icon-btn-product" /> Place Bid</Link>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="next2">
                    <div className="sc-product style1">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product79.jpg" alt="images" />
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
                                <div className="bid">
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
                </li>
            </ul>
        </div>
    )
}

export default SliderCard
