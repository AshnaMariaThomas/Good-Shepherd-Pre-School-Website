"use client"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import ProgramsSection from "@/components/programs-section"
import NewsSection from "@/components/news-section"
import ResourcesPreview from "@/components/resources-preview"
import GallerySection from "@/components/gallery-home"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ProgramsSection />
      <NewsSection />
      <GallerySection />
      <ResourcesPreview />
      <Footer />
    </div>
  )
}
