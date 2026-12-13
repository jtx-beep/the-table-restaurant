import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { MenuSection } from "@/components/MenuSection";
import { Offers } from "@/components/Offers";
import { Gallery } from "@/components/Gallery";
import { Reservations } from "@/components/Reservations";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <MenuSection />
      <Offers />
      <Gallery />
      <Reservations />
      <Contact />
    </>
  );
}
