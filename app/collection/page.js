import dynamic from 'next/dynamic'
const PortfolioFilter1 = dynamic(() => import('@/components/elements/PortfolioFilter1'), {
  ssr: false,
})
import BtnOption from "@/components/elements/BtnOption"
import Layout from "@/components/layout/Layout"
import Link from "next/link"
export default function Collection() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="title">
                <div>
                    <section className="tf-banner-collection">
                        <div className="tf-container">
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="banner-collection-inner">
                                        <img src="/assets/images/collection/banner-collection.jpg" alt="Image" className="img-bg" />
                                        <img src="/assets/images/collection/img-banner-collection.png" alt="Image" className="img-banner" />
                                        <div className="button-top">
                                            <Link href="#" className="btn-wishlish"><i className="far fa-heart" /> Add to Wishlist</Link>
                                            <Link href="#" className="btn-collect"><i className="far fa-long-arrow-right" /></Link>
                                            <BtnOption />
                                        </div>
                                    </div>
                                    <div className="tf-heading style-5">
                                        <h2 className="heading">8SIAN Main Collection</h2>
                                        <p className="sub-heading">@8SIAN</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="tf-collection-page tf-filter">
                        <div className="tf-container">
                            <PortfolioFilter1 />
                        </div>
                    </section>
                </div>

            </Layout>
        </>
    )
}