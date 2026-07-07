"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Video, FileText, Download, MoreVertical } from "lucide-react"

interface Resource {
  id: string
  title: string
  description: string
  category: string
  type: "pdf" | "video"
  fileUrl: string
  fileName: string
  downloads: number
  uploadedAt: string
}

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([])
  const [categories, setCategories] = useState<string[]>(["All"])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchResources = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const response = await fetch("/api/resources")
        if (response.ok) {
          const data = await response.json()
          setResources(data)

          // Extract unique categories
          const uniqueCategories = ["All", ...new Set(data.map((r: Resource) => r.category))]
          setCategories(uniqueCategories)
        } else {
          setError("Failed to load resources")
        }
      } catch (err) {
        console.error("Error fetching resources:", err)
        setError("Failed to load resources")
      } finally {
        setIsLoading(false)
      }
    }

    fetchResources()
  }, [])

  const filteredResources =
    selectedCategory === "All" ? resources : resources.filter((r) => r.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-primary py-12 md:py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Educational Resources</h1>
          <p className="text-lg text-white/90">
            Access learning materials, videos, and guides for parents and children
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white py-8 border-b border-border sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  selectedCategory === category
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-foreground hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <p className="text-muted-foreground text-lg">Loading resources...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500 text-lg mb-4">{error}</p>
            </div>
          ) : filteredResources.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No resources found in this category.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => {
                const Icon = resource.type === "pdf" ? FileText : Video
                return (
                  <div
                    key={resource.id}
                    className="bg-white rounded-xl p-6 border border-border hover:border-primary hover:shadow-lg transition"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <button className="text-muted-foreground hover:text-foreground">
                        <MoreVertical size={20} />
                      </button>
                    </div>

                    <h3 className="text-lg font-bold text-foreground mb-2">{resource.title}</h3>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{resource.description}</p>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-xs text-muted-foreground">{resource.downloads} downloads</span>
                      <a
                        href={resource.fileUrl}
                        download
                        className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-3 py-2 rounded-lg font-semibold transition text-sm"
                      >
                        <Download size={16} />
                        <span className="hidden sm:inline">Download</span>
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Stats Section */}
          {resources.length > 0 && (
            <div className="mt-16 grid md:grid-cols-3 gap-6 pt-12 border-t border-border">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{resources.length}+</div>
                <p className="text-muted-foreground">Resources Available</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">
                  {resources.reduce((sum, r) => sum + r.downloads, 0).toLocaleString()}
                </div>
                <p className="text-muted-foreground">Total Downloads</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{categories.length - 1}</div>
                <p className="text-muted-foreground">Categories</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
