
import Layout from "@/components/layout/Layout"
import Link from "next/link"
export default function HelpCenter() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="title">
                <section className="tf-help-center">
                    <div className="tf-container">
                        <div className="row justify-content-center">
                            <div className="col-lg-8 col-md-12">
                                <div className="tf-heading style-5">
                                    <h4 className="heading">How Can We Help You?</h4>
                                    <p className="sub-heading">Lorem Ipsum Dolor Sit Amet, Consectetur Adipisicing Elit. Laborum Obcaecati Dignissimos Quae Quo Ad Iste Ipsum Officiis Deleniti Asperiores Sit. </p>
                                </div>
                                <form action="#" className="help-center-form">
                                    <input type="text" placeholder="Enter Question..." required />
                                    <button><i className="far fa-search" /></button>
                                </form>
                                <h4 className="heading-help">Recent Questions</h4>
                                <div className="tf-create-wrap">
                                    <div className="tf-create style-2">
                                        <div className="icon">
                                            <img src="/assets/images/svg/icon-create-5.svg" alt="Image" />
                                        </div>
                                        <h6 className="title"><Link href="#"> Getting Started</Link></h6>
                                        <p className="content">Learn how to create an account, set up your wallet, and what you can do on BinaSea</p>
                                        <div className="button">
                                            <Link href="#" className="tf-button">View more<i className="fal fa-long-arrow-right" /></Link>
                                        </div>
                                    </div>
                                    <div className="tf-create style-2">
                                        <div className="icon">
                                            <img src="/assets/images/svg/icon-create-6.svg" alt="Image" />
                                        </div>
                                        <h6 className="title"><Link href="#">Creating</Link> </h6>
                                        <p className="content">Learn how to create an account, set up your wallet, and what you can do on BinaSea</p>
                                        <div className="button">
                                            <Link href="#" className="tf-button">View more<i className="fal fa-long-arrow-right" /></Link>
                                        </div>
                                    </div>
                                    <div className="tf-create style-2">
                                        <div className="icon">
                                            <img src="/assets/images/svg/icon-create-3.svg" alt="Image" />
                                        </div>
                                        <h6 className="title"><Link href="#">Buying</Link> </h6>
                                        <p className="content">Learn how to create an account, set up your wallet, and what you can do on BinaSea</p>
                                        <div className="button">
                                            <Link href="#" className="tf-button">View more<i className="fal fa-long-arrow-right" /></Link>
                                        </div>
                                    </div>
                                    <div className="tf-create style-2">
                                        <div className="icon">
                                            <img src="/assets/images/svg/icon-create-7.svg" alt="Image" />
                                        </div>
                                        <h6 className="title"><Link href="#">Selling</Link> </h6>
                                        <p className="content">Learn how to create an account, set up your wallet, and what you can do on BinaSea</p>
                                        <div className="button">
                                            <Link href="#" className="tf-button">View more<i className="fal fa-long-arrow-right" /></Link>
                                        </div>
                                    </div>
                                    <div className="tf-create style-2">
                                        <div className="icon">
                                            <img src="/assets/images/svg/icon-create-8.svg" alt="Image" />
                                        </div>
                                        <h6 className="title"><Link href="#">Partner</Link> </h6>
                                        <p className="content">Learn how to create an account, set up your wallet, and what you can do on BinaSea</p>
                                        <div className="button">
                                            <Link href="#" className="tf-button">View more<i className="fal fa-long-arrow-right" /></Link>
                                        </div>
                                    </div>
                                    <div className="tf-create style-2">
                                        <div className="icon">
                                            <img src="/assets/images/svg/icon-create-9.svg" alt="Image" />
                                        </div>
                                        <h6 className="title"><Link href="#">Developers</Link> </h6>
                                        <p className="content">Learn how to create an account, set up your wallet, and what you can do on BinaSea</p>
                                        <div className="button">
                                            <Link href="#" className="tf-button">View more<i className="fal fa-long-arrow-right" /></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </Layout>
        </>
    )
}