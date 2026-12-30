import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import MenuSection from "@/components/MenuSection";
import Gallery from "@/components/Gallery";
import Events from "@/components/Events";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <MenuSection />
        <Gallery />
        <Events />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
