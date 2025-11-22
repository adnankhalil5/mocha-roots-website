import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import FarmsSection from "@/components/FarmsSection";
import RoasterySection from "@/components/RoasterySection";
import CafeDiningSection from "@/components/CafeDiningSection";
import GallerySection from "@/components/GallerySection";
import VisitUsSection from "@/components/VisitUsSection";
import Footer from "@/components/Footer";
import fs from "fs";
import path from "path";

function getGalleryImages() {
  try {
    const galleryDir = path.join(process.cwd(), "public", "gallery");
    const files = fs.readdirSync(galleryDir);

    // Filter for image files (jpg, jpeg, png, webp)
    const imageFiles = files.filter((file) =>
      /\.(jpg|jpeg|png|webp)$/i.test(file)
    );

    // Sort numerically if they are numbered, otherwise alphabetically
    imageFiles.sort((a, b) => {
      const numA = parseInt(a);
      const numB = parseInt(b);
      if (!isNaN(numA) && !isNaN(numB)) {
        return numA - numB;
      }
      return a.localeCompare(b);
    });

    return imageFiles.map((file) => `/gallery/${file}`);
  } catch (error) {
    console.error("Error reading gallery directory:", error);
    return [];
  }
}

export default function Home() {
  const galleryImages = getGalleryImages();

  return (
    <main className="min-h-screen flex flex-col w-full">
      <HeroSection />
      <StorySection />
      <FarmsSection />
      <RoasterySection />
      <CafeDiningSection />
      <GallerySection images={galleryImages} />
      <VisitUsSection />
      <Footer />
    </main>
  );
}
