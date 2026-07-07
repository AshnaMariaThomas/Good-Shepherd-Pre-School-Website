"use client"
import { ArrowRight } from "lucide-react"

const newsItems = [
  {
    id: 1,
    title: "Annual Day Celebration",
    excerpt: "Join us for our Annual Day celebration! A wonderful showcase of children's talents and achievements.",
    date: "Nov 20, 2024",
    category: "Events",
    badge: "Featured",
  },
  {
    id: 2,
    title: "New Classroom Renovation Complete",
    excerpt: "Our classrooms have been upgraded with modern learning tools and interactive displays.",
    date: "Nov 15, 2024",
    category: "Updates",
  },
  {
    id: 3,
    title: "Parent Workshop - Child Psychology",
    excerpt: "Attend our expert-led workshop on understanding child development and behavior.",
    date: "Nov 10, 2024",
    category: "Workshops",
  },
]

export default function NewsSection() {
  return (
    <section className="py-20 md:py-32 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-start md:items-center mb-16 flex-col md:flex-row gap-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-2">Latest News & Announcements</h2>
            <p className="text-muted-foreground mt-2">Stay updated with our latest events and announcements</p>
          </div>
          <a
            href="/news"
            className="hidden md:inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold smooth-transition group"
          >
            View All <ArrowRight size={20} className="group-hover:translate-x-1 smooth-transition" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {newsItems.map((item, idx) => (
            <a
              key={item.id}
              href={`/news/${item.id}`}
              className="group fade-in-up bg-white rounded-3xl p-6 shadow-organic hover:shadow-float smooth-transition transform hover:scale-105 hover:-translate-y-1 overflow-hidden"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded group-hover:bg-primary group-hover:text-white smooth-transition">
                    {item.category}
                  </span>
                  {item.badge && (
                    <span className="px-2 py-1 bg-accent/20 text-accent text-xs font-bold rounded">{item.badge}</span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary smooth-transition">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">{item.excerpt}</p>
                <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 smooth-transition">
                  Read More <ArrowRight size={16} />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <a
            href="/news"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded font-semibold hover:bg-primary-dark smooth-transition transform hover:scale-105"
          >
            View All News <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
