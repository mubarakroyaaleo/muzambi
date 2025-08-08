
import Layout from "@/components/layout/Layout"
import BannerCreate3 from "@/components/sections/BannerCreate3"
import Collection5 from "@/components/sections/Collection5"
import HotPick4 from "@/components/sections/HotPick4"
import LiveAuction4 from "@/components/sections/LiveAuction4"
import Slider5 from "@/components/sections/Slider5"
import TopSeller5 from "@/components/sections/TopSeller5"
export default function Home5() {

    return (
        <>
            <Layout headerStyle={1} footerStyle={1} hAbsolate>
                <Slider5 />
                <LiveAuction4 />
                <TopSeller5 />
                <HotPick4 />
                <Collection5 />
                <BannerCreate3 />
            </Layout>
        </>
    )
}