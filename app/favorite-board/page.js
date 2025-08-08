
import Tab2 from "@/components/elements/Tab2"
import Layout from "@/components/layout/Layout"
export default function FavouriteBoard() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1}  breadcrumbTitle="Profile">
                <div className="container-fluid">
                    <div className="row">
                        <div className="thumb-pagetitle">
                            <img src="assets/images/background/thumb-pagetitle.jpg" alt="images" />
                        </div>
                    </div>
                </div>
                <section className="tf-dashboard tf-tab2">
                    <div className="tf-container">
                        <div className="row ">
                            <Tab2 />
                        </div>
                    </div>
                </section>

            </Layout>
        </>
    )
}