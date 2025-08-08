import dynamic from 'next/dynamic'
const PortfolioFilter2 = dynamic(() => import('@/components/elements/PortfolioFilter2'), {
  ssr: false,
})
import Layout from "@/components/layout/Layout"
export default function ExploreBanner() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Explore Banner" breadcrumbHeading>
                <div>
                    <section className="tf-baner-live-auction style-2">
                        <div className="tf-container">
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="banner-liver-auction-wrap">
                                        <div className="content">
                                            <div className="heading">
                                                <h2 className="title">Big Boss #1238</h2>
                                                <span className="label">Coming soon</span>
                                            </div>
                                            <div className="price">
                                                <span className="icon"><i className="fab fa-ethereum" /></span>
                                                <span>5 ETH</span>
                                            </div>
                                            <p className="sub-heading">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                                        </div>
                                        <div className="image">
                                            <img src="/assets/images/img-banner-explore.png" alt="Image" className="img1" />
                                            <img src="/assets/images/img-banner-live-auction-2.png" alt="Image" className="img2" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="tf-live-auction explore-banner tf-filter">
                        <div className="tf-container">
                            <PortfolioFilter2 />
                        </div>
                    </section>
                </div>

            </Layout>
        </>
    )
}