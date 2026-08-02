import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Experience from "@/components/home/Experience";
import Accommodation from "@/components/home/Accommodation";
import GalleryPreview from "@/components/home/GalleryPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import GoogleReviews from "@/components/home/GoogleReviews";
import LocationPreview from "@/components/home/LocationPreview";
import FinalCta from "@/components/home/FinalCta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Accommodation />
      <GalleryPreview />
      <WhyChooseUs />
      <GoogleReviews />
      <LocationPreview />
      <FinalCta />
    </>
  );
}
