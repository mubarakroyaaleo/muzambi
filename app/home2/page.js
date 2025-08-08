
import Layout from "@/components/layout/Layout"
import Category2 from "@/components/sections/Category2"
import Collection2 from "@/components/sections/Collection2"
import CreateAndSell2 from "@/components/sections/CreateAndSell2"
import Explore2 from "@/components/sections/Explore2"
import HotPick2 from "@/components/sections/HotPick2"
import LiveAuction2 from "@/components/sections/LiveAuction2"
import Slider2 from "@/components/sections/Slider2"
import TopSeller2 from "@/components/sections/TopSeller2"
export default function Home2() {

    return (
        <>
            <Layout headerStyle={1} footerStyle={1} hAbsolate>
                <Slider2 />
                <Category2 />
                <LiveAuction2 />
                <CreateAndSell2 />
                <HotPick2 />
                <Collection2 />
                <TopSeller2 />
                <Explore2 />
            </Layout>
        </>
    )
}