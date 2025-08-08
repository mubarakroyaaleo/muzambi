
import dynamic from 'next/dynamic'
const PortfolioFilter1 = dynamic(() => import('@/components/elements/PortfolioFilter1'), {
  ssr: false,
})
import Layout from "@/components/layout/Layout"
import Link from "next/link"
export default function LiveAuction() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Live Auctions" breadcrumbHeading>
                <section className="tf-live-auction tf-filter">
                    <div className="tf-container">
                    <PortfolioFilter1 />
                    </div>
                </section>

            </Layout>
        </>
    )
}