"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { X, ChevronLeft, ChevronRight, Play, FileText, Download } from "lucide-react"

interface MediaItem {
  id: string
  type: "photo" | "video" | "resource"
  title: string
  url: string
  category?: string
  description?: string
  resourceType?: "pdf" | "video"
}

export default function GalleryPage() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([])
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedType, setSelectedType] = useState("All")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchAllMedia()
  }, [])

  const fetchAllMedia = async () => {
    setIsLoading(true)
    try {
      // Fetch photos
      const photosRes = await fetch("/api/media/photo")
      const photos = photosRes.ok ? await photosRes.json() : []

      // Fetch videos
      const videosRes = await fetch("/api/media/video")
      const videos = videosRes.ok ? await videosRes.json() : []

      // Combine all media
      const allMedia: MediaItem[] = [
        ...photos.map((p: any) => ({
          id: p.id || p.name,
          type: "photo" as const,
          title: (p.name || p.id || "Untitled").replace(/\.[^/.]+$/, ""),
          url: p.url,
          category: "Photos"
        })),
        ...videos.map((v: any) => ({
          id: v.id || v.name,
          type: "video" as const,
          title: (v.name || v.id || "Untitled").replace(/\.[^/.]+$/, ""),
          url: v.url,
          category: "Videos"
        }))
      ]

      setMediaItems(allMedia)
    } catch (error) {
      console.error("Failed to fetch media:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const types = ["All", "Photos", "Videos"]
  const categories = ["All", ...new Set(mediaItems.map((item) => item.category).filter(Boolean) as string[])]

  const filteredItems = mediaItems.filter(item => {
    const typeMatch = selectedType === "All" || item.category === selectedType
    const categoryMatch = selectedCategory === "All" || item.category === selectedCategory
    return typeMatch && categoryMatch
  })

  const handlePrevious = () => {
    if (selectedItem) {
      const currentIndex = filteredItems.findIndex((item) => item.id === selectedItem.id)
      if (currentIndex > 0) {
        setSelectedItem(filteredItems[currentIndex - 1])
      }
    }
  }

  const handleNext = () => {
    if (selectedItem) {
      const currentIndex = filteredItems.findIndex((item) => item.id === selectedItem.id)
      if (currentIndex < filteredItems.length - 1) {
        setSelectedItem(filteredItems[currentIndex + 1])
      }
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-primary py-12 md:py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-lg text-white/90">Explore our photos, videos, and resources</p>
        </div>
      </section>

      {/* Type Filter */}
      <section className="bg-white py-6 border-b border-border sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 flex-wrap mb-4">
            <p className="text-sm font-semibold text-muted-foreground mr-2 flex items-center">Type:</p>
            {types.map((type) => (
              <button
                key={type}
                onClick={() => {
                  setSelectedType(type)
                  setSelectedCategory("All")
                  setSelectedItem(null)
                }}
                className={`px-4 py-2 rounded-lg font-semibold transition ${selectedType === type
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-foreground hover:bg-gray-200"
                  }`}
              >
                {type}
              </button>
            ))}
          </div>

          {selectedType !== "All" && categories.length > 1 && (
            <div className="flex gap-2 flex-wrap">
              <p className="text-sm font-semibold text-muted-foreground mr-2 flex items-center">Category:</p>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category)
                    setSelectedItem(null)
                  }}
                  className={`px-3 py-1 rounded-lg text-sm font-semibold transition ${selectedCategory === category
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-foreground hover:bg-gray-200"
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Loading...</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No items found. Upload some media from the admin panel!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="relative overflow-hidden rounded-lg aspect-square cursor-pointer group bg-gray-100"
                >
                  {item.type === "photo" && (
                    <img
                      src={item.url || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                  )}

                  {item.type === "video" && (
                    <div className="w-full h-full bg-black flex items-center justify-center">
                      <Play className="w-16 h-16 text-white" fill="white" />
                    </div>
                  )}

                  {item.type === "resource" && (
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/30 flex items-center justify-center">
                      <FileText className="w-16 h-16 text-primary" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <span className="text-white font-semibold text-center px-4">{item.title}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-xl font-bold text-foreground">{selectedItem.title}</h2>
              <button onClick={() => setSelectedItem(null)} className="p-2 hover:bg-gray-100 rounded-lg transition">
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="relative">
              {selectedItem.type === "photo" && (
                <img src={selectedItem.url || "/placeholder.svg"} alt={selectedItem.title} className="w-full h-auto" />
              )}

              {selectedItem.type === "video" && (
                <div className="aspect-video bg-black">
                  <video
                    src={selectedItem.url}
                    controls
                    autoPlay
                    className="w-full h-full"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              )}

              {selectedItem.type === "resource" && (
                <div className="p-8 text-center">
                  <FileText className="w-24 h-24 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">{selectedItem.title}</h3>
                  {selectedItem.description && (
                    <p className="text-muted-foreground mb-6">{selectedItem.description}</p>
                  )}
                  <a
                    href={selectedItem.url}
                    download
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition font-semibold"
                  >
                    <Download size={20} />
                    Download {selectedItem.resourceType?.toUpperCase()}
                  </a>
                </div>
              )}

              {/* Navigation */}
              {selectedItem.type !== "resource" && (
                <>
                  <button
                    onClick={handlePrevious}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white hover:bg-gray-100 rounded-full transition"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white hover:bg-gray-100 rounded-full transition"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-50 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{selectedItem.title}</p>
                  <p className="text-sm text-muted-foreground">{selectedItem.category}</p>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
