
import Layout from "@/components/layout/Layout"
import Artis from "@/components/sections/Artis"
import BannerCreate4 from "@/components/sections/BannerCreate4"
import Collection6 from "@/components/sections/Collection6"
import HotPick5 from "@/components/sections/HotPick5"
import LiveAuction5 from "@/components/sections/LiveAuction5"
import Slider5 from "@/components/sections/Slider5"
import Slider6 from "@/components/sections/Slider6"
import TopSeller6 from "@/components/sections/TopSeller6"
export default function Home6() {

    return (
        <>
            <Layout headerStyle={1} footerStyle={1} hAbsolate>
                <Slider5 />
                <Artis />
                <LiveAuction5 />
                <Collection6 />
                <HotPick5 />
                <TopSeller6 />
                <BannerCreate4 />
            </Layout>
        </>
    )
}