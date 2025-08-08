import dynamic from 'next/dynamic'
const PortfolioFilter3 = dynamic(() => import('@/components/elements/PortfolioFilter3'), {
  ssr: false,
})
export default function Explore3() {
    return (
        <>

            <section className="tf-section tf-explore tf-filter">
                <div className="tf-container">
                    <PortfolioFilter3 />
                </div>
            </section>
        </>
    )
}
