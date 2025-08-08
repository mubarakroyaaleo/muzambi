
'use client'
import Link from "next/link"
import { TypeAnimation } from "react-type-animation"
export default function BannerCreate1() {
    return (
        <>

            <section className="tf-section tf-banner-create banner3">
                <div className="tf-container">
                    <div className="row vertical-middle">
                        <div className="col-md-6">
                            <div className="content-banner ">
                                <h2 className="wow fadeInUp">Creat and Sell
                                    Your <span className="animationtext clip">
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
                                    </span></h2>
                                <p className="wow fadeInUp">Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet </p>
                                <div className="group-btn wow fadeInUp">
                                    <Link href="/add-NFT" className="tf-button style-2 btn-1">Creat Item</Link>
                                    <Link href="/live-auction" className="tf-button style-3 btn-2">Discover more</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="content-right">
                                <div className="thumb">
                                    <img className="ani4" src="/assets/images/banner/thumb-banner2.png" alt="images" />
                                    <img className="details-thumb" src="/assets/images/banner/details3.png" alt="images" />
                                    <img className="details-thumb2 ani4" src="/assets/images/banner/details1.png" alt="images" />
                                    <img className="details-thumb3 ani5" src="/assets/images/banner/details2.png" alt="images" />
                                    <img className="details-thumb4" src="/assets/images/banner/details4.png" alt="images" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
