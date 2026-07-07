"use client"
import { BookMarked, Video, FileText, ArrowRight } from "lucide-react"
import { useState } from "react"

const resources = [
  {
    icon: BookMarked,
    title: "Learning Materials",
    description: "Downloadable worksheets and learning materials for children",
    link: "/resources",
  },
  {
    icon: Video,
    title: "Educational Videos",
    description: "Curated videos for learning and entertainment",
    link: "/resources",
  },
  {
    icon: FileText,
    title: "Parent Guides",
    description: "Resources and tips for parents to support learning at home",
    link: "/resources",
  },
]

export default function ResourcesPreview() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Educational Resources</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Access a wealth of learning materials and resources for parents and children
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {resources.map((resource, index) => {
            const Icon = resource.icon
            return (
              <a
                key={index}
                href={resource.link}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative p-8 rounded bg-white border border-border hover:border-primary hover:shadow-lg smooth-transition transform hover:scale-105 overflow-hidden scale-in"
              >
                <div className="relative z-10">
                  <div className="mb-6 p-4 bg-primary/10 rounded w-fit group-hover:bg-primary group-hover:text-white smooth-transition">
                    <Icon className="w-8 h-8 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary smooth-transition">
                    {resource.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{resource.description}</p>
                  <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 smooth-transition">
                    Explore <ArrowRight size={20} />
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
