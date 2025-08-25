import Header from "@/components/Navbar/Header";
import HeroSection from "@/pages/Home/components/HeroSection";
import FeaturesGrid from "@/pages/Home/components/FeaturesGrid";
import FAQ from "@/pages/Home/components/FAQ";
import AuctionPlatform from "@/pages/Home/components/AuctionPlatform ";
import ProcurementSection from "@/pages/Home/components/ProcurementSection";
import TestimonialsSection from "@/pages/Home/components/TestimonialsSection";
import Footer from "@/pages/Home/components/Footer";
import JoinTeam from "@/pages/Home/components/JoinTeam";
import FeatureandProcess from "@/components/ui/FeatureandProcess";
import SmarterAuction from "@/pages/Home/components/SmarterAuction";
import Features from "@/pages/Home/components/Features";

const Home = () => {
  return (  
    <div className="min-h-screen">
      <Header />
      <div className="pt-16">
        <HeroSection />
        <Features />
        <SmarterAuction/>
        <FeatureandProcess />
        <AuctionPlatform />
        <FeaturesGrid />
        <FAQ/>
        <TestimonialsSection />
        <ProcurementSection />

        <JoinTeam/>
        <Footer />
      </div>
    </div>
  );
};

export default Home;