
import Layout from "@/components/layout/Layout"
import Link from "next/link"
export default function ConnectWallet() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="title">
                <section className="tf-connect-wallet">
                    <div className="tf-container">
                        <div className="row justify-content-center">
                            <div className="col-md-12">
                                <div className="tf-heading style-5">
                                    <h4 className="heading">Connect Your Wallet</h4>
                                    <p className="sub-heading">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laborum obcaecati dignissimos quae quo ad iste ipsum officiis deleniti asperiores sit. </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="tf-wallet">
                                    <div className="icon">
                                        <img src="/assets/images/svg/icon-wallet-1.svg" alt="Image" />
                                        <span className="label">BETA</span>
                                    </div>
                                    <h6 className="title"><Link href="#"> Meta Mask</Link></h6>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters</p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="tf-wallet">
                                    <div className="icon">
                                        <img src="/assets/images/svg/icon-wallet-2.svg" alt="Image" />
                                    </div>
                                    <h6 className="title"><Link href="#">Bitski</Link> </h6>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="tf-wallet">
                                    <div className="icon">
                                        <img src="/assets/images/svg/icon-wallet-3.svg" alt="Image" />
                                        <span className="label">BETA</span>
                                    </div>
                                    <h6 className="title"><Link href="#">Wallet Connect</Link> </h6>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="tf-wallet">
                                    <div className="icon">
                                        <img src="/assets/images/svg/icon-wallet-4.svg" alt="Image" />
                                    </div>
                                    <h6 className="title"><Link href="#"> Coin Base</Link></h6>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="tf-wallet">
                                    <div className="icon">
                                        <img src="/assets/images/svg/icon-wallet-5.svg" alt="Image" />
                                        <span className="label">BETA</span>
                                    </div>
                                    <h6 className="title"><Link href="#"> Authereum</Link></h6>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="tf-wallet">
                                    <div className="icon">
                                        <img src="/assets/images/svg/icon-wallet-6.svg" alt="Image" />
                                        <span className="label">BETA</span>
                                    </div>
                                    <h6 className="title"><Link href="#">Kaikas</Link> </h6>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="tf-wallet">
                                    <div className="icon">
                                        <img src="/assets/images/svg/icon-wallet-7.svg" alt="Image" />
                                    </div>
                                    <h6 className="title"><Link href="#">Torus</Link> </h6>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a </p>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="tf-wallet">
                                    <div className="icon">
                                        <img src="/assets/images/svg/icon-wallet-8.svg" alt="Image" />
                                        <span className="label">BETA</span>
                                    </div>
                                    <h6 className="title"><Link href="#"> Fortmatic</Link></h6>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </Layout>
        </>
    )
}