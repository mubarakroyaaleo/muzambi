

import Link from "next/link"
import dynamic from 'next/dynamic'
const PortfolioFilter1 = dynamic(() => import('@/components/elements/PortfolioFilter1'), {
    ssr: false,
})
export default function HotAuction() {
    return (
        <>

            <section className="tf-section tf-hot-auction tf-filter">
                <div className="tf-container">
                    <PortfolioFilter1 />
                </div>
            </section>
        </>
    )
}
