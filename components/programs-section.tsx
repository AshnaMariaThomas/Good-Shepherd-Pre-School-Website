"use client"
import { BookOpen, Users, Cake, Brain, Home, GraduationCap } from "lucide-react"
import { useState } from "react"

const programs = [
  {
    icon: Cake,
    title: "Play Group",
    description:
      "Perfect introduction to early learning for children aged 1.5-3 years. A gentle, welcoming environment where children begin their educational journey with social skills, creativity, and confidence.",
    color: "bg-secondary",
    textColor: "text-secondary-foreground",
    ageGroup: "1.5 - 3 years",
  },
  {
    icon: BookOpen,
    title: "Nursery",
    description:
      "Designed for children aged 3-4 years. Structured learning with freedom of play and creativity, focusing on foundational academic skills and social, emotional, and physical growth.",
    color: "bg-accent",
    textColor: "text-accent-foreground",
    ageGroup: "3 - 4 years",
  },
  {
    icon: Brain,
    title: "Junior KG",
    description:
      "Young learners ready to embark on an exciting journey of discovery and growth. We foster curiosity, creativity, and critical thinking in a fun and safe environment.",
    color: "bg-primary",
    textColor: "text-primary-foreground",
    ageGroup: "4 - 5 years",
  },
  {
    icon: Users,
    title: "Senior KG",
    description:
      "Well-rounded, engaging, and enriching experience preparing children for formal schooling. Building advanced concepts and preparing children academically, socially, and emotionally.",
    color: "bg-secondary",
    textColor: "text-secondary-foreground",
    ageGroup: "5 - 6 years",
  },
  {
    icon: Home,
    title: "Day Care",
    description:
      "Safe, nurturing, and enriching environment for children aged 6 months to 5 years. Part-time or full-time care ensuring your child feels loved, comfortable, and engaged.",
    color: "bg-accent",
    textColor: "text-accent-foreground",
    ageGroup: "6 months - 5 years",
  },
  {
    icon: GraduationCap,
    title: "Nursery Teacher Training (NTT)",
    description:
      "Comprehensive program for aspiring early childhood educators. Equips students with knowledge, skills, and practical experience to teach and care for young children ages 3-5.",
    color: "bg-primary",
    textColor: "text-primary-foreground",
    ageGroup: "Professional Course",
  },
]

export default function ProgramsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="programs" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Our Programs</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Comprehensive age-appropriate programs designed to nurture every aspect of child development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program: any, index) => {
            const Icon = program.icon
            const iconWrapperClass = program.customIconWrapperClass || `inline-block p-4 rounded-2xl ${program.color} bg-opacity-20 mb-6`
            const iconClass = program.customIconClass || `h-8 w-8 ${program.color.replace('bg-', 'text-')}-foreground`
            const pillClass = program.customPillClass || `px-4 py-1.5 text-sm font-semibold rounded-full ${program.color} ${program.textColor} shadow-sm`

            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative p-8 rounded-3xl bg-white shadow-organic hover:shadow-float smooth-transition transform hover:scale-105 overflow-hidden scale-in"
              >
                <div className={iconWrapperClass}>
                  <Icon className={iconClass} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{program.title}</h3>
                <p className="text-base text-muted-foreground mb-8 leading-relaxed">{program.description}</p>
                <div className="absolute bottom-6 left-6 right-6 flex justify-start">
                  <span className={pillClass}>
                    {program.ageGroup}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
