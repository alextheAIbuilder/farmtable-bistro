import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import SeasonalMenu from "@/components/SeasonalMenu";
import FarmPartners from "@/components/FarmPartners";
import PrivateDining from "@/components/PrivateDining";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <Philosophy />
      <SeasonalMenu />
      <FarmPartners />
      <PrivateDining />
      <Gallery />
      <Reviews />
      <Reservation />
      <Footer />
    </main>
  );
}
