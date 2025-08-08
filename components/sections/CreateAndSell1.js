

import Link from "next/link"
export default function CreateAndSell1() {
    return (
        <>

            <section className="tf-section tf-create-and-sell">
                <div className="tf-container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="tf-heading style-2 mb40 wow fadeInUp">
                                <h4 className="heading">Create And Sell NFTs</h4>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="tf-create wow fadeInUp" data-wow-delay="0.2s">
                                <div className="icon">
                                    <img src="/assets/images/svg/icon-create-1.svg" alt="Image" />
                                </div>
                                <h6 className="title"><Link href="#"> Set up your wallet</Link></h6>
                                <p className="content">Sed Ut Perspiciatis Unde Omnis Iste Natus Error Sit Voluptatem Accusantium Doloremque</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="tf-create wow fadeInUp" data-wow-delay="0.4s">
                                <div className="icon">
                                    <img src="/assets/images/svg/icon-create-2.svg" alt="Image" />
                                </div>
                                <h6 className="title"><Link href="#">Create Your collection</Link> </h6>
                                <p className="content">Sed Ut Perspiciatis Unde Omnis Iste Natus Error Sit Voluptatem Accusantium Doloremque</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="tf-create wow fadeInUp" data-wow-delay="0.6s">
                                <div className="icon">
                                    <img src="/assets/images/svg/icon-create-3.svg" alt="Image" />
                                </div>
                                <h6 className="title"><Link href="#">Add Your NFTs</Link> </h6>
                                <p className="content">Sed Ut Perspiciatis Unde Omnis Iste Natus Error Sit Voluptatem Accusantium Doloremque</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="tf-create wow fadeInUp" data-wow-delay="0.8s">
                                <div className="icon">
                                    <img src="/assets/images/svg/icon-create-4.svg" alt="Image" />
                                </div>
                                <h6 className="title"><Link href="#"> List them for sale</Link></h6>
                                <p className="content">Sed Ut Perspiciatis Unde Omnis Iste Natus Error Sit Voluptatem Accusantium Doloremque</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
