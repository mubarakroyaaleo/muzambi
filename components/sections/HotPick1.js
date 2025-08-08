
import dynamic from 'next/dynamic'
const PortfolioFilter2 = dynamic(() => import('@/components/elements/PortfolioFilter2'), {
  ssr: false,
})
export default function HotPick1() {
    return (
        <>

            <section className="tf-section tf-hot-pick tf-filter">
                <div className="tf-container">
                    <PortfolioFilter2 />
                </div>
            </section>
        </>
    )
}
