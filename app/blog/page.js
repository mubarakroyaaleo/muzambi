
import Layout from "@/components/layout/Layout"
import Link from "next/link"
export default function Blog() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Blog 1" breadcrumbHeading>
                <section className="tf-blog">
                    <div className="tf-container">
                        <div className="row">
                            <div className="col-md-6">
                                <article className="tf-blog-item">
                                    <div className="image">
                                        <Link href="/blog-details"><img src="/assets/images/blog/blog-1.jpg" alt="Image" /></Link>
                                    </div>
                                    <div className="title">
                                        <h5><Link href="/blog-details">The Next Big Trend In Crypto</Link></h5>
                                        <Link href="/blog-details" className="tf-button style-1"><span>Music NFT’s</span></Link>
                                    </div>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters...</p>
                                    <div className="meta">
                                        <span className="admin"> <i className="fal fa-user" />
                                            By SalvadorDali
                                        </span>
                                        <span className="date"><i className="far fa-clock" />Feb 19, 2021</span>
                                    </div>
                                </article>
                            </div>
                            <div className="col-md-6">
                                <article className="tf-blog-item">
                                    <div className="image">
                                        <Link href="/blog-details"><img src="/assets/images/blog/blog-2.jpg" alt="Image" /></Link>
                                    </div>
                                    <div className="title">
                                        <h5><Link href="/blog-details">Decentraland And Meta Verse</Link></h5>
                                        <Link href="/blog-details" className="tf-button style-1"><span>Music NFT’s</span></Link>
                                    </div>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters...</p>
                                    <div className="meta">
                                        <span className="admin"> <i className="fal fa-user" />
                                            By SalvadorDali
                                        </span>
                                        <span className="date"><i className="far fa-clock" />Feb 19, 2021</span>
                                    </div>
                                </article>
                            </div>
                            <div className="col-md-6">
                                <article className="tf-blog-item">
                                    <div className="image">
                                        <Link href="/blog-details"><img src="/assets/images/blog/blog-3.jpg" alt="Image" /></Link>
                                    </div>
                                    <div className="title">
                                        <h5><Link href="/blog-details">Beeple Everydays The First 10 Days</Link></h5>
                                        <Link href="/blog-details" className="tf-button style-1"><span>Music NFT’s</span></Link>
                                    </div>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters...</p>
                                    <div className="meta">
                                        <span className="admin"> <i className="fal fa-user" />
                                            By SalvadorDali
                                        </span>
                                        <span className="date"><i className="far fa-clock" />Feb 19, 2021</span>
                                    </div>
                                </article>
                            </div>
                            <div className="col-md-6">
                                <article className="tf-blog-item">
                                    <div className="image">
                                        <Link href="/blog-details"><img src="/assets/images/blog/blog-4.jpg" alt="Image" /></Link>
                                    </div>
                                    <div className="title">
                                        <h5><Link href="/blog-details">Videos Releases Car Drive</Link></h5>
                                        <Link href="/blog-details" className="tf-button style-1"><span>Music NFT’s</span></Link>
                                    </div>
                                    <p className="content">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters...</p>
                                    <div className="meta">
                                        <span className="admin"> <i className="fal fa-user" />
                                            By SalvadorDali
                                        </span>
                                        <span className="date"><i className="far fa-clock" />Feb 19, 2021</span>
                                    </div>
                                </article>
                            </div>
                            <div className="col-md-12 ">
                                <div className="load-more">
                                    <Link className="tf-button loadmore" href="#">Load more</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>


            </Layout>
        </>
    )
}