'use client'
import CountDownTime from "@/components/elements/CountDownTime"
import Wishlist from "@/components/elements/Wishlist"
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState } from 'react'
export default function Faq() {
    const [isAccordion, setIsAccordion] = useState(1)
    const handleAccordion = (key) => {
        setIsAccordion((prevState) => prevState === key ? null : key)
    }
    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="title">
                <div>
                    <section className="tf-faq">
                        <div className="tf-container">
                            <div className="row justify-content-center">
                                <div className="col-md-8">
                                    <div className="tf-heading style-5">
                                        <h4 className="heading">Frequently Questions</h4>
                                        <p className="sub-heading">Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit. Laborum Obcaecati Dignissimos Quae Quo Ad Iste Ipsum Officiis Deleniti Asperiores Sit. </p>
                                    </div>
                                    <div className="tf-accordion">
                                        <div className="tf-toggle" onClick={() => handleAccordion(1)}>
                                            <h6 className={isAccordion == 1 ? "tf-toggle-title active" : "tf-toggle-title"}> What Is MiNFT ?</h6>
                                            <div className="tf-toggle-content" style={{ display: `${isAccordion == 1 ? "block" : "none"}` }}>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu sapien, lacus vitae sapien nulla amet risus nunc. Faucibus nunc, egestas quis semper porttitor. Fermentum magna commodo sodales curabitur. Pharetra, gravida nunc aliquam dolor id magna eu orci. Porttitor magna nulla est amet dolor ultricies egestas gravida. Nulla pellentesque convallis ligula placerat consectetur tortor, lobortis velit risus.
                                            </div>
                                        </div>
                                        <div className="tf-toggle" onClick={() => handleAccordion(2)}>
                                            <h6 className={isAccordion == 2 ? "tf-toggle-title active" : "tf-toggle-title"}>How We Can Buy And Invest NFT ?</h6>
                                            <div className="tf-toggle-content" style={{ display: `${isAccordion == 2 ? "block" : "none"}` }}>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu sapien, lacus vitae sapien nulla amet risus nunc. Faucibus nunc, egestas quis semper porttitor. Fermentum magna commodo sodales curabitur. Pharetra, gravida nunc aliquam dolor id magna eu orci. Porttitor magna nulla est amet dolor ultricies egestas gravida. Nulla pellentesque convallis ligula placerat consectetur tortor, lobortis velit risus.
                                            </div>
                                        </div>
                                        <div className="tf-toggle" onClick={() => handleAccordion(3)}>
                                            <h6 className={isAccordion == 3 ? "tf-toggle-title active" : "tf-toggle-title"}>Why We Should Choose Binasea ?</h6>
                                            <div className="tf-toggle-content" style={{ display: `${isAccordion == 3 ? "block" : "none"}` }}>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu sapien, lacus vitae sapien nulla amet risus nunc. Faucibus nunc, egestas quis semper porttitor. Fermentum magna commodo sodales curabitur. Pharetra, gravida nunc aliquam dolor id magna eu orci. Porttitor magna nulla est amet dolor ultricies egestas gravida. Nulla pellentesque convallis ligula placerat consectetur tortor, lobortis velit risus.
                                            </div>
                                        </div>
                                        <div className="tf-toggle" onClick={() => handleAccordion(4)}>
                                            <h6 className={isAccordion == 4 ? "tf-toggle-title active" : "tf-toggle-title"}>How Secure Is This Token ?</h6>
                                            <div className="tf-toggle-content" style={{ display: `${isAccordion == 4 ? "block" : "none"}` }}>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu sapien, lacus vitae sapien nulla amet risus nunc. Faucibus nunc, egestas quis semper porttitor. Fermentum magna commodo sodales curabitur. Pharetra, gravida nunc aliquam dolor id magna eu orci. Porttitor magna nulla est amet dolor ultricies egestas gravida. Nulla pellentesque convallis ligula placerat consectetur tortor, lobortis velit risus.
                                            </div>
                                        </div>
                                        <div className="tf-toggle" onClick={() => handleAccordion(5)}>
                                            <h6 className={isAccordion == 5 ? "tf-toggle-title active" : "tf-toggle-title"}>How Quickly Can I Get Customer Support?</h6>
                                            <div className="tf-toggle-content" style={{ display: `${isAccordion == 5 ? "block" : "none"}` }}>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu sapien, lacus vitae sapien nulla amet risus nunc. Faucibus nunc, egestas quis semper porttitor. Fermentum magna commodo sodales curabitur. Pharetra, gravida nunc aliquam dolor id magna eu orci. Porttitor magna nulla est amet dolor ultricies egestas gravida. Nulla pellentesque convallis ligula placerat consectetur tortor, lobortis velit risus.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="tf-explore-more faq">
                        <div className="tf-container">
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="tf-heading style-2">
                                        <h4 className="heading">Explore More</h4>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d cyber">
                                    <div className="sc-product style1">
                                        <div className="top">
                                            <Link href="#" className="tag">Sweet Baby #1</Link>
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
                                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d pixel">
                                    <div className="sc-product style1">
                                        <div className="top">
                                            <Link href="#" className="tag">Avidlines #14843</Link>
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
                                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d music">
                                    <div className="sc-product style1">
                                        <div className="top">
                                            <Link href="#" className="tag">Avidlines #14843</Link>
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
                                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d 2d">
                                    <div className="sc-product style1">
                                        <div className="top">
                                            <Link href="#" className="tag">Chimera #977</Link>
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
                            </div>
                        </div>
                    </section>
                </div>

            </Layout>
        </>
    )
}