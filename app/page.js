
import Layout from "@/components/layout/Layout"
import BannerCreate2 from "@/components/sections/BannerCreate2"
import HotAuction from "@/components/sections/HotAuction"
import HotPick3 from "@/components/sections/HotPick3"
import Slider4 from "@/components/sections/Slider4"
import TopCollection4 from "@/components/sections/TopCollection4"
import TopSeller4 from "@/components/sections/TopSeller4"
export default function Home4() {

    return (
        <>
            <Layout headerStyle={1} footerStyle={1} hAbsolate>
                <Slider4 />
                <TopSeller4 />
                {/* <HotAuction /> */}
                <TopCollection4 />
                <BannerCreate2 />
                <HotPick3 />
            </Layout>
        </>
    )
}