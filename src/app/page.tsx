import {Header} from "@/app/components/header";
import {HeroSection} from "@/app/components/hero-section";
import {SocialProof} from "@/app/components/social-proof";
import {FeaturesSection} from "@/app/components/features-section";
import {StatsSection} from "@/app/components/stats-section";
import {CTASection} from "@/app/components/cta-section";
import {Footer} from "@/app/components/footer";


export default function Home() {
    return (
        <div className="w-full flex min-h-screen flex-col items-center">
            <Header />
            <main className="flex-1">
                <HeroSection />
                <SocialProof />
                <FeaturesSection />
                <StatsSection />
                <CTASection />
            </main>
            <Footer />
        </div>
    )
}
