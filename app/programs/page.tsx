"use client"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { BookOpen, Users, Cake, Brain, Home, GraduationCap } from "lucide-react"
import Link from "next/link"

const programsDetails = [
  {
    id: 1,
    icon: Cake,
    title: "Play Group",
    ageGroup: "1.5 - 3 years",
    color: "bg-creamy-peach",
    fullDescription: `Our Play Group is the perfect introduction to early learning for young children. Designed for children aged 1.5 to 3 years, our Play Group program provides a gentle, welcoming environment where children can begin their educational journey. This is the first step toward building social skills, creativity, and confidence in a fun and supportive atmosphere.`,
    highlights: [
      "Gentle and welcoming environment",
      "Introduction to early learning",
      "Social skills development",
      "Creative expression",
      "Building confidence",
      "Supportive atmosphere",
    ],
    image: "/toddlers-playing-in-preschool-playgroup.jpg",
  },
  {
    id: 2,
    icon: BookOpen,
    title: "Nursery",
    ageGroup: "3 - 4 years",
    color: "bg-baby-blue",
    fullDescription: `Our Nursery program is designed for children aged 3 to 4 years. This is a wonderful phase where children begin to explore more structured learning while still enjoying the freedom of play and creativity. Our Nursery program focuses on developing foundational academic skills, as well as social, emotional, and physical growth, all within a fun and nurturing environment.`,
    highlights: [
      "Structured learning with play",
      "Foundational academic skills",
      "Creative freedom",
      "Social development",
      "Emotional growth",
      "Physical development",
    ],
    image: "/nursery-children-learning-with-teacher.jpg",
  },
  {
    id: 3,
    icon: Brain,
    title: "Junior KG",
    ageGroup: "4 - 5 years",
    color: "bg-soft-lilac",
    fullDescription: `We believe in laying the foundation for lifelong learning in a nurturing and stimulating environment. Our Junior KG section is designed for young learners who are ready to embark on an exciting journey of discovery and growth. We aim to foster curiosity, creativity, and critical thinking, all while ensuring a fun and safe experience for each child.`,
    highlights: [
      "Foundation for lifelong learning",
      "Nurturing and stimulating environment",
      "Curiosity and exploration",
      "Creative thinking",
      "Critical thinking skills",
      "Safe and fun learning",
    ],
    image: "/junior-kg-children-engaged-in-learning-activities.jpg",
  },
  {
    id: 4,
    icon: Users,
    title: "Senior KG",
    ageGroup: "5 - 6 years",
    color: "bg-blush-pink",
    fullDescription: `Our Senior KG program is designed to provide a well-rounded, engaging, and enriching experience for children preparing for the transition to formal schooling. In the Senior KG section, we continue to build upon the foundational skills learned in Junior KG, while introducing more advanced concepts that challenge and inspire our young learners. Our goal is to prepare children academically, socially, and emotionally for their next big step in education.`,
    highlights: [
      "Well-rounded experience",
      "Transition to formal schooling",
      "Advanced concepts",
      "Academic preparation",
      "Social readiness",
      "Emotional development",
    ],
    image: "/senior-kg-children-in-classroom-learning.jpg",
  },
  {
    id: 5,
    icon: Home,
    title: "Day Care",
    ageGroup: "6 months - 5 years",
    color: "bg-mint-green",
    fullDescription: `We understand that parents need reliable and caring support for their children while they are at work or engaged in other commitments. Our Day Care Program is designed to provide a safe, nurturing, and enriching environment for children aged 6 months to 5 years. Whether you need part-time or full-time care, we ensure that your child feels loved, comfortable, and engaged throughout the day.`,
    highlights: [
      "Safe environment",
      "Reliable and caring support",
      "Part-time or full-time options",
      "Age-appropriate care",
      "Engaging activities",
      "Nurturing atmosphere",
    ],
    image: "/day-care-center-with-children-playing-safely.jpg",
  },
  {
    id: 6,
    icon: GraduationCap,
    title: "Nursery Teacher Training (NTT)",
    ageGroup: "Professional Course",
    color: "bg-soft-lilac",
    fullDescription: `We offer a comprehensive Nursery Teacher Training (NTT) program designed for individuals who aspire to become skilled and compassionate early childhood educators. Our NTT program equips students with the knowledge, skills, and practical experience required to teach and care for young children in the formative years (ages 3-5). This program is perfect for those who are passionate about working with young learners and shaping their educational journey from the very beginning.`,
    highlights: [
      "Comprehensive curriculum",
      "Skilled educator training",
      "Compassionate teaching approach",
      "Practical experience",
      "Child development knowledge",
      "Professional qualification",
    ],
    image: "/teacher-training-classroom-education.jpg",
  },
]

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-12 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">Our Programs</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Age-appropriate, comprehensive programs designed to nurture and develop every child's unique potential
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {programsDetails.map((program, index) => {
              const Icon = program.icon
              return (
                <div
                  key={program.id}
                  className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Image Side */}
                  <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
                    <img
                      src={program.image || "/placeholder.svg"}
                      alt={program.title}
                      className="rounded-2xl shadow-xl w-full h-80 object-cover"
                    />
                  </div>

                  {/* Content Side */}
                  <div className={`${index % 2 === 1 ? "md:order-1" : ""}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-3 ${program.color} rounded-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground">{program.title}</h2>
                        <p className="text-primary font-semibold">{program.ageGroup}</p>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-lg leading-relaxed mb-6">{program.fullDescription}</p>

                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-foreground mb-3">Program Highlights:</h3>
                      <ul className="space-y-2">
                        {program.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-muted-foreground">
                            <div className={`w-2 h-2 rounded-full ${program.color}`}></div>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href="/contact"
                      className={`inline-block px-6 py-3 ${program.color} text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 smooth-transition`}
                    >
                      Enroll Now
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Give Your Child the Best Start?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8">Enroll now for your kid's bright future!</p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-black font-semibold rounded-lg hover:shadow-lg hover:scale-105 smooth-transition"
          >
            Contact Us Today
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
