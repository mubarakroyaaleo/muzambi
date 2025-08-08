'use client'
import Isotope from "isotope-layout"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"

export default function PortfolioFilter3() {
    const isotope = useRef()
    const [filterKey, setFilterKey] = useState("t3d")
    useEffect(() => {
        setTimeout(() => {
            isotope.current = new Isotope(".tf-filter-container", {
                itemSelector: ".tf-loadmore",
                // layoutMode: "tf-loadmore",
                percentPosition: true,
                masonry: {
                    columnWidth: ".tf-loadmore",
                },
                animationOptions: {
                    duration: 750,
                    easing: "linear",
                    queue: false,
                },
            })
        }, 1000)
    }, [])
    useEffect(() => {
        if (isotope.current) {
            filterKey === "*"
                ? isotope.current.arrange({ filter: `*` })
                : isotope.current.arrange({ filter: `.${filterKey}` })
        }
    }, [filterKey])
    const handleFilterKeyChange = useCallback((key) => () => {
        setFilterKey(key)
    },
        []
    )

    const activeBtn = (value) => (value === filterKey ? "active" : "")


    return (
        <>
            <div className="row ">
                <div className="col-md-12">
                    <div className="tf-heading style-2 wow fadeInUp">
                        <h4 className="heading">Explore</h4>
                    </div>
                </div>
                <div className="col-md-12">
                    <div className="top-menu wow fadeInUp">
                        <ul className="filter-menu">
                            <li className={activeBtn("t3d")} onClick={handleFilterKeyChange("t3d")}><a data-filter=".t3d">3D MODEL</a></li>
                            <li className={activeBtn("anime")} onClick={handleFilterKeyChange("anime")}><a data-filter=".anime">ANIME/MANGA</a></li>
                            <li className={activeBtn("cyber")} onClick={handleFilterKeyChange("cyber")}><a data-filter=".cyber">CYBER PUNK</a></li>
                            <li className={activeBtn("pixel")} onClick={handleFilterKeyChange("pixel")}><a data-filter=".pixel">PIXEL ART </a></li>
                            <li className={activeBtn("music")} onClick={handleFilterKeyChange("music")}><a data-filter=".music">MUSIC </a></li>
                            <li className={activeBtn("abstract")} onClick={handleFilterKeyChange("abstract")}><a data-filter=".abstract">ABSTRACT </a></li>
                            <li className={activeBtn("art")} onClick={handleFilterKeyChange("art")}><a data-filter=".art">2d ARTS </a></li>
                        </ul>
                        <select className="custom-select" id="item-category-select">
                            <option value="recently_listed">Recently Listed</option>
                            <option value="recently_created" selected>Recently Created</option>
                            <option value="recently_sold">Recently Sold</option>
                            <option value="recently_received">Recently Received</option>
                            <option value="recently_soon">Recently Soon</option>
                            <option value="recently_low_to_high">Recently Low to High</option>
                            <option value="recently_last_sale">Recently Last Sale</option>
                            <option value="oldest">Oldest</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="row tf-filter-container wow fadeInUp">
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d cyber">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product3.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“The Monkey sad ”</Link> </div>
                                <div className="creator"> <Link href="#">@SolvadorDali</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d pixel">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product44.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“Phyllis Lowe”</Link> </div>
                                <div className="creator"> <Link href="#">@Samson Hartley</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d music">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product45.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“Camille Rogers”</Link> </div>
                                <div className="creator"> <Link href="#">@SolvadorDali</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d 2d">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product46.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“Skye Carter”</Link> </div>
                                <div className="creator"> <Link href="#">@Russell Loxley</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d abstract">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product48.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“Valentine Romero”</Link> </div>
                                <div className="creator"> <Link href="#">@IrisHayward</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d abstract">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product49.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“Julia Tomlinson”</Link> </div>
                                <div className="creator"> <Link href="#">@ZoePeay</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d anime">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product50.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“Herbert Nunez”</Link> </div>
                                <div className="creator"> <Link href="#">@JuliaTomlinson</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d anime">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product47.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“Herbert Little”</Link> </div>
                                <div className="creator"> <Link href="#">@Sidney Hall</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore anime ">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product3.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“The Monkey sad ”</Link> </div>
                                <div className="creator"> <Link href="#">@SolvadorDali</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore cyber ">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product45.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“The Monkey sad ”</Link> </div>
                                <div className="creator"> <Link href="#">@SolvadorDali</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore pixel ">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product47.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“The Monkey sad ”</Link> </div>
                                <div className="creator"> <Link href="#">@SolvadorDali</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore music ">
                    <div className="sc-product style3">
                        <div className="features">
                            <div className="product-media">
                                <img src="/assets/images/product/product49.jpg" alt="images" />
                            </div>
                        </div>
                        <div className="content">
                            <div className="details-product">
                                <div className="title"> <Link href="/item-details">“The Monkey sad ”</Link> </div>
                                <div className="creator"> <Link href="#">@SolvadorDali</Link> </div>
                            </div>
                            <div className="price">
                                <div className="subtitle">Current bid</div>
                                <div className="cash">1.56wETH</div>
                            </div>
                            <div className="profile-author">
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Jordan" tabIndex={0}><img src="/assets/images/author/authorpd14.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Daniel Rose" tabIndex={0}><img src="/assets/images/author/authorpd15.png" alt="images" /></Link>
                                <Link href="#" className="avatar" data-tooltip="Creator: Solvador" tabIndex={0}><img src="/assets/images/author/authorpd16.png" alt="images" /></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-md-12">
                <div className="btn-loadmore mt6 wow fadeInUp">
                    <Link href="/explore-grid" className="tf-button loadmore style-5">Load More</Link>
                </div>
            </div>
        </>
    )
}
