
import Layout from "@/components/layout/Layout"
import Link from "next/link"
export default function Ranking() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Ranking" breadcrumbHeading>
                <section className="tf-ranking tf-filter">
                    <div className="tf-container">
                        <div className="row ">
                            <div className="col-md-12">
                                <div className="top-menu">
                                    <ul className="filter-menu">
                                        <li className="active"><Link href="#" data-filter=".3d">3D MODEL</Link></li>
                                        <li><Link href="#" data-filter=".anime">ANIME/MANGA</Link></li>
                                        <li><Link href="#" data-filter=".cyber">CYBER PUNK</Link></li>
                                        <li><Link href="#" data-filter=".pixel">PIXEL ART </Link></li>
                                        <li><Link href="#" data-filter=".music">MUSIC </Link></li>
                                        <li><Link href="#" data-filter=".abstract">ABSTRACT </Link></li>
                                        <li><Link href="#" data-filter=".2d">2D ARTS </Link></li>
                                    </ul>
                                    <select className="custom-select" id="item-category-select">
                                        <option value="last_3_days">Last 3 days</option>
                                        <option value="last_7_days" selected>Last 7 days</option>
                                        <option value="last_14_days">Last 14 days</option>
                                        <option value="last_21_days">Last 21 days</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="table-ranking">
                            <div className="title-ranking">
                                <div className="col-ranking">#</div>
                                <div className="col-ranking">Collection</div>
                                <div className="col-ranking">Volume</div>
                                <div className="col-ranking">24h %</div>
                                <div className="col-ranking">7d %</div>
                                <div className="col-ranking">Floor Price</div>
                                <div className="col-ranking">Owners</div>
                                <div className="col-ranking">Assets</div>
                            </div>
                        </div>
                        <div className="table-ranking tf-filter-container">
                            <div className="content-ranking tf-loadmore 3d anime music">
                                <div className="col-ranking">1</div>
                                <div className="col-ranking"><div className="image"><img src="/assets/images/ranking/ranking-1.png" alt="Image" /><div className="icon"><i className="far fa-check" /></div></div> Abstraction</div>
                                <div className="col-ranking">12,4353</div>
                                <div className="col-ranking">+3456%</div>
                                <div className="col-ranking">-564%</div>
                                <div className="col-ranking">12,4353 ETH</div>
                                <div className="col-ranking">3.3k</div>
                                <div className="col-ranking">23k</div>
                            </div>
                            <div className="content-ranking tf-loadmore 3d cyber music">
                                <div className="col-ranking">2</div>
                                <div className="col-ranking"><div className="image"><img src="/assets/images/ranking/ranking-2.png" alt="Image" /><div className="icon"><i className="far fa-check" /></div></div> Abstraction</div>
                                <div className="col-ranking">12,4353</div>
                                <div className="col-ranking">+3456%</div>
                                <div className="col-ranking">-564%</div>
                                <div className="col-ranking">12,4353 ETH</div>
                                <div className="col-ranking">3.3k</div>
                                <div className="col-ranking">23k</div>
                            </div>
                            <div className="content-ranking tf-loadmore 3d anime pixel">
                                <div className="col-ranking">3</div>
                                <div className="col-ranking"><div className="image"><img src="/assets/images/ranking/ranking-3.png" alt="Image" /><div className="icon"><i className="far fa-check" /></div></div> Abstraction</div>
                                <div className="col-ranking">12,4353</div>
                                <div className="col-ranking">+3456%</div>
                                <div className="col-ranking">-564%</div>
                                <div className="col-ranking">12,4353 ETH</div>
                                <div className="col-ranking">3.3k</div>
                                <div className="col-ranking">23k</div>
                            </div>
                            <div className="content-ranking tf-loadmore 3d pixel 2d">
                                <div className="col-ranking">4</div>
                                <div className="col-ranking"><div className="image"><img src="/assets/images/ranking/ranking-4.png" alt="Image" /><div className="icon"><i className="far fa-check" /></div></div> Abstraction</div>
                                <div className="col-ranking">12,4353</div>
                                <div className="col-ranking">+3456%</div>
                                <div className="col-ranking">-564%</div>
                                <div className="col-ranking">12,4353 ETH</div>
                                <div className="col-ranking">3.3k</div>
                                <div className="col-ranking">23k</div>
                            </div>
                            <div className="content-ranking tf-loadmore 3d cyber">
                                <div className="col-ranking">5</div>
                                <div className="col-ranking"><div className="image"><img src="/assets/images/ranking/ranking-1.png" alt="Image" /><div className="icon"><i className="far fa-check" /></div></div> Abstraction</div>
                                <div className="col-ranking">12,4353</div>
                                <div className="col-ranking">+3456%</div>
                                <div className="col-ranking">-564%</div>
                                <div className="col-ranking">12,4353 ETH</div>
                                <div className="col-ranking">3.3k</div>
                                <div className="col-ranking">23k</div>
                            </div>
                            <div className="content-ranking tf-loadmore 3d music 2d">
                                <div className="col-ranking">6</div>
                                <div className="col-ranking"><div className="image"><img src="/assets/images/ranking/ranking-4.png" alt="Image" /><div className="icon"><i className="far fa-check" /></div></div> Abstraction</div>
                                <div className="col-ranking">12,4353</div>
                                <div className="col-ranking">+3456%</div>
                                <div className="col-ranking">-564%</div>
                                <div className="col-ranking">12,4353 ETH</div>
                                <div className="col-ranking">3.3k</div>
                                <div className="col-ranking">23k</div>
                            </div>
                            <div className="content-ranking tf-loadmore 3d cyber abstract 2d">
                                <div className="col-ranking">7</div>
                                <div className="col-ranking"><div className="image"><img src="/assets/images/ranking/ranking-1.png" alt="Image" /><div className="icon"><i className="far fa-check" /></div></div> Abstraction</div>
                                <div className="col-ranking">12,4353</div>
                                <div className="col-ranking">+3456%</div>
                                <div className="col-ranking">-564%</div>
                                <div className="col-ranking">12,4353 ETH</div>
                                <div className="col-ranking">3.3k</div>
                                <div className="col-ranking">23k</div>
                            </div>
                        </div>
                        <div className="col-md-12">
                            <div className="tf-pagination">
                                <Link href="#" className="tf-button active">1-25</Link>
                                <Link href="#" className="tf-button">25-35</Link>
                                <Link href="#" className="tf-button ">35-50</Link>
                            </div>
                        </div>
                    </div>
                </section>

            </Layout>
        </>
    )
}