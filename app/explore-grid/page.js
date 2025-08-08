
import dynamic from 'next/dynamic'
const PortfolioFilter2 = dynamic(() => import('@/components/elements/PortfolioFilter2'), {
  ssr: false,
})
import Layout from "@/components/layout/Layout"
export default function ExploreGrid() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Explore Grid" breadcrumbHeading>
                <section className="tf-live-auction explore tf-filter">
                    <div className="tf-container">
                        <PortfolioFilter2 />
                    </div>
                </section>

            </Layout>
        </>
    )
}