import Link from "next/link"

export default function Footer1() {
    return (
        <>

            <footer className="footer">
                <div className="tf-container">
                    <div className="row">
                        <div className="col-xl-4 col-lg-3 col-md-3">
                            <div className="widget widget-infor">
                                <div  className="logo">
                                    <img id="logo_footer" width={500} height={50} src="/assets/images/logo/muzambi_logo2.png" alt="Image" />
                                </div>
                                <p className="content">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
                                <ul className="social-item">
                                    <li><Link href="#"><i className="fab fa-twitter" /></Link></li>
                                    <li><Link href="#"><i className="fab fa-facebook" /></Link></li>
                                    <li><Link href="#"><i className="fab fa-telegram-plane" /></Link></li>
                                    <li><Link href="#"><i className="fab fa-youtube" /></Link></li>
                                    <li><Link href="#"><i className="icon-fl-tik-tok-2" /></Link></li>
                                    <li><Link href="#"><i className="icon-fl-vt" /></Link></li>
                                </ul>
                                <p className="copy-right">Copyright © 2022 Themesflat. All Rights Reserved.
                                </p>
                            </div>
                        </div>
                        <div className="col-xl-5 col-lg-5 col-md-5">
                            <div className="widget widget-menu">
                                <div className="menu menu-1">
                                    <h6 className="widget-title">Maketplace</h6>
                                    <ul>
                                        <li><Link href="#">Explore</Link></li>
                                        <li><Link href="#">Item Detail</Link></li>
                                        <li><Link href="#">Live Auditon</Link></li>
                                    </ul>
                                </div>
                                <div className="menu menu-2">
                                    <h6 className="widget-title">Stats</h6>
                                    <ul>
                                        <li><Link href="#">Ranking</Link></li>
                                        <li><Link href="#">Ativity</Link></li>
                                        <li><Link href="#">Auther</Link></li>
                                    </ul>
                                </div>
                                <div className="menu menu-3">
                                    <h6 className="widget-title">Resoure</h6>
                                    <ul>
                                        <li><Link href="#">Blogs</Link></li>
                                        <li><Link href="#">Help and Center</Link></li>
                                        <li><Link href="#">FaQs</Link></li>
                                    </ul>
                                </div>
                                <div className="menu menu-4">
                                    <h6 className="widget-title">My account</h6>
                                    <ul>
                                        <li><Link href="#">Profile</Link></li>
                                        <li><Link href="#">My wallet</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-4">
                            <div className="widget widget-subcribe">
                                <h6 className="widget-title">Subscribe Us</h6>
                                <p className="content">Signup for our newsletter to get the latest news in your inbox.</p>
                                <form action="#" id="subscribe-form">
                                    <input type="email" placeholder="Info@yourgmail.com" required id="subscribe-email" />
                                    <button className="tf-button" type="submit" id="subscribe-button"><i className="icon-fl-send" /></button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

        </>
    )
}
