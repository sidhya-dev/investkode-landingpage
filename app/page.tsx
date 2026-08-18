import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuoteTicker from "@/components/QuoteTicker";
import OpeningTruth from "@/components/OpeningTruth";
import Mission from "@/components/Mission";
import WhyJoin from "@/components/WhyJoin";
import OpenRoles from "@/components/OpenRoles";
import Values from "@/components/Values";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <QuoteTicker />
        <OpeningTruth />
        <Mission />
        <WhyJoin />
        <OpenRoles />
        <Values />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
