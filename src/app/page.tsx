import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { BarbersPreview } from "@/components/sections/BarbersPreview";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { ContactsPreview } from "@/components/sections/ContactsPreview";

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <ServicesPreview />
      <BarbersPreview />
      <GalleryPreview />
      <BookingCTA />
      <ContactsPreview />
    </div>
  );
}
