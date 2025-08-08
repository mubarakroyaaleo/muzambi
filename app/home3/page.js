
import Layout from "@/components/layout/Layout"
import BannerCreate1 from "@/components/sections/BannerCreate1"
import Category3 from "@/components/sections/Category3"
import Collection3 from "@/components/sections/Collection3"
import Explore3 from "@/components/sections/Explore3"
import LiveAuction3 from "@/components/sections/LiveAuction3"
import Slider3 from "@/components/sections/Slider3"
import TopSeller3 from "@/components/sections/TopSeller3"
export default function Home3() {

    return (
        <>
            <Layout headerStyle={1} footerStyle={1} hAbsolate>
                <Slider3 />
                <Category3 />
                <LiveAuction3 />
                <TopSeller3 />
                <Explore3 />
                <Collection3 />
                <BannerCreate1 />
            </Layout>
        </>
    )
}