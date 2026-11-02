import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import HighlightsRibbon from "@/components/sections/HighlightsRibbon";
import Rooms from "@/components/sections/Rooms";
import Bar from "@/components/sections/Bar";
import Menu from "@/components/sections/Menu";
import Garden from "@/components/sections/Garden";
import LiveMusic from "@/components/sections/LiveMusic";
import Events from "@/components/sections/Events";
import CarWash from "@/components/sections/CarWash";
import Booking from "@/components/sections/Booking";
import Instagram from "@/components/sections/Instagram";
import Footer from "@/components/layout/Footer";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <HighlightsRibbon />
      <Rooms />
      <Bar />
      <Menu />
      <Garden />
      <LiveMusic />
      <Events />
      <CarWash />
      <Booking />
      <Instagram />
      <Footer />
    </main>
  );
}