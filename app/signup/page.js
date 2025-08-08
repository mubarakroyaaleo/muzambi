
import Layout from "@/components/layout/Layout"
import Link from "next/link"
export default function Singup() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="title">
                <section className="tf-login">
                    <div className="tf-container">
                        <div className="row justify-content-center">
                            <div className="col-md-12">
                                <div className="tf-heading style-2">
                                    <h4 className="heading">Sign Up To NFT</h4>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-9 col-md-12">
                                <form action="#" id="contactform">
                                    <fieldset><input id="name" name="name" tabIndex={1} aria-required="true" required type="text" placeholder="User name" /></fieldset>
                                    <fieldset> <input id="showpassword" name="password" tabIndex={2} aria-required="true" type="password" placeholder="Password" required />
                                        </fieldset>
                                    <fieldset className="mb24"> <input id="showpassword2" name="password" tabIndex={2} aria-required="true" type="password" placeholder="Confirm password" required />
                                        </fieldset>
                                    <div className="forgot-pass-wrap">
                                        <label>I agree to the terms and services
                                            <input type="checkbox" />
                                            <span className="btn-checkbox" />
                                        </label>
                                    </div>
                                    <div className="title-login">Or login with social</div>
                                    <div className="button-gg"><Link href="#"><i className="fab fa-facebook" />Facebook</Link></div>
                                    <div className="button-gg mb33"><Link href="#"><i className="fab fa-google" />Google</Link>
                                    </div>
                                    <button className="submit" type="submit">Login</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>

            </Layout>
        </>
    )
}