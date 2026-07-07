import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import MenuHighlights from "@/components/MenuHighlights";
import Ambience from "@/components/Ambience";
import Reviews from "@/components/Reviews";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF6EF] selection:bg-[#C0975A]/30 selection:text-[#1F3A2C]">
      <Navigation />
      <Hero />
      <Story />
      <MenuHighlights />
      <Ambience />
      <Reviews />
      <Reservation />
      <Footer />
    </main>
  );
}
