"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Award, Users, Lightbulb, Heart, BookOpen, Smile } from "lucide-react"

interface Teacher {
  name: string
  role: string
  image: string
  bio: string
}

const teachers: Teacher[] = [
  {
    name: "Preethi Varghese",
    role: "Principal",
    image: "https://goodshepherdpreschool.in/wp-content/uploads/2024/06/preethi-principal.jpg",
    bio: "Visionary principal with extensive experience in early childhood education and child development",
  },
  {
    name: "Pavithra",
    role: "Lead Teacher",
    image: "https://goodshepherdpreschool.in/wp-content/uploads/2024/06/pavithra-teacher.jpg",
    bio: "Specializes in creative learning and activity-based education with passion for child engagement",
  },
  {
    name: "Preethi Sagar",
    role: "Teacher",
    image: "https://goodshepherdpreschool.in/wp-content/uploads/2024/06/preethi-sagar-teacher.jpg",
    bio: "Passionate about child development and interactive learning methods",
  },
  {
    name: "Anitha",
    role: "Teacher",
    image: "https://goodshepherdpreschool.in/wp-content/uploads/2024/06/anitha-teacher.jpg",
    bio: "Dedicated to nurturing confidence and independence in every child",
  },
  {
    name: "Poornima",
    role: "Teacher",
    image: "https://goodshepherdpreschool.in/wp-content/uploads/2024/06/poornima-teacher.jpg",
    bio: "Expert in communication skills and emotional development for young learners",
  },
  {
    name: "Sojalin Mahapatra",
    role: "Teacher",
    image: "https://goodshepherdpreschool.in/wp-content/uploads/2024/06/sojalin-teacher.jpg",
    bio: "Focuses on research-based learning and innovation in early childhood education",
  },
  {
    name: "Thanusree",
    role: "Teacher",
    image: "https://goodshepherdpreschool.in/wp-content/uploads/2024/06/thanusree-teacher.jpg",
    bio: "Committed to holistic child development and self-management skills",
  },
  {
    name: "Sadhiya",
    role: "Teacher",
    image: "https://goodshepherdpreschool.in/wp-content/uploads/2024/06/sadhiya-teacher.jpg",
    bio: "Experienced in creating safe and stimulating learning environments",
  },
  {
    name: "Archana Praveen",
    role: "Teacher",
    image: "https://goodshepherdpreschool.in/wp-content/uploads/2024/06/archana-teacher.jpg",
    bio: "Passionate about social skills and collaborative learning experiences",
  },
]

const philosophyPoints = [
  {
    icon: Heart,
    title: "Social Skills",
    description: "Encouraging positive interactions, teamwork, and empathy among peers.",
  },
  {
    icon: Lightbulb,
    title: "Research Skills",
    description: "Stimulating curiosity and a desire to explore the world around them.",
  },
  {
    icon: BookOpen,
    title: "Innovation Skills",
    description: "Nurturing creativity and problem-solving abilities.",
  },
  {
    icon: Users,
    title: "Communication Skills",
    description: "Enhancing verbal and non-verbal communication for effective expression.",
  },
  {
    icon: Smile,
    title: "Self-Management Skills",
    description: "Teaching responsibility, independence, and self-discipline.",
  },
  {
    icon: Award,
    title: "Holistic Development",
    description: "Nurturing the whole child – mind, body, and spirit.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-primary py-12 md:py-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">About Us</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Welcome to Good Shepherd Pre-School – Where young minds flourish in a nurturing, motivating, and stimulating
            environment.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                At Good Shepherd Pre-School, we are dedicated to creating a nurturing, motivating, and stimulating
                environment where young minds can flourish. Our mission is to provide a non-judgmental space where every
                child feels valued, safe, and encouraged to explore their unique potential.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                We believe that each child is a unique individual with their own strengths, interests, and ways of
                learning. Our approach is centered on fostering these individual differences while promoting a love for
                learning.
              </p>
            </div>
            <div className="fade-in-up" style={{ animationDelay: "100ms" }}>
              <div className="bg-primary/20 rounded-2xl p-8 border border-primary/10">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-primary rounded-lg text-white text-center hover:scale-105 transition">
                    <p className="text-3xl font-bold">15+</p>
                    <p className="text-sm">Years Experience</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg text-white text-center hover:scale-105 transition">
                    <p className="text-3xl font-bold">500+</p>
                    <p className="text-sm">Happy Families</p>
                  </div>
                  <div className="p-4 bg-accent rounded-lg text-white text-center hover:scale-105 transition">
                    <p className="text-3xl font-bold">9</p>
                    <p className="text-sm">Expert Teachers</p>
                  </div>
                  <div className="p-4 bg-soft-lilac rounded-lg text-white text-center hover:scale-105 transition">
                    <p className="text-3xl font-bold">100%</p>
                    <p className="text-sm">Safe Space</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Philosophy</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We strive to cultivate essential life skills that prepare children for future success and happiness
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {philosophyPoints.map((point, index) => {
              const Icon = point.icon
              return (
                <div
                  key={index}
                  className="p-6 bg-white rounded-xl border border-border hover:border-primary hover:shadow-lg transition group cursor-pointer"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:scale-110 transition">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{point.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{point.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-12 md:py-16 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">Our Approach</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="p-6 bg-primary/5 rounded-xl border border-primary/10">
              <h3 className="font-bold text-lg text-foreground mb-3">Flexible & Responsive</h3>
              <p className="text-muted-foreground">
                Our curriculum is designed to be flexible and responsive to the needs of each child, incorporating a
                variety of teaching methods and activities that cater to different learning styles.
              </p>
            </div>

            <div className="p-6 bg-accent/5 rounded-xl border border-accent/10">
              <h3 className="font-bold text-lg text-foreground mb-3">Play-Based Learning</h3>
              <p className="text-muted-foreground">
                We emphasize hands-on experiences, play-based learning, and opportunities for creative expression,
                ensuring that learning is not only educational but also fun and engaging.
              </p>
            </div>
          </div>

          <div className="bg-primary/10 rounded-xl p-8 border border-primary/20">
            <h3 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Why Choose Us?
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="font-semibold text-foreground mb-2">Experienced & Caring Staff</p>
                <p className="text-sm text-muted-foreground">
                  Our team of educators is passionate about early childhood education and dedicated to providing the
                  best care.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground mb-2">Safe & Stimulating Environment</p>
                <p className="text-sm text-muted-foreground">
                  Our facilities are designed to be safe, welcoming, and conducive to learning with plenty of space for
                  exploration.
                </p>
              </div>
              <div>
                <p className="font-semibold text-foreground mb-2">Community Focus</p>
                <p className="text-sm text-muted-foreground">
                  We value families in the educational journey and actively encourage parental involvement and
                  communication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Teachers Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Dedicated Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Inspiring young minds every day – Our team of experienced educators committed to nurturing your child's
              growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teachers.map((teacher, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden border border-border hover:border-primary hover:shadow-xl transition"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative h-64 overflow-hidden bg-primary/20">
                  <img
                    src={teacher.image || "/placeholder.svg"}
                    alt={teacher.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40"></div>
                </div>

                <div className="p-6">
                  <h3 className="font-bold text-lg text-foreground">{teacher.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">{teacher.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{teacher.bio}</p>

                  <div className="mt-4 pt-4 border-t border-border flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <Heart className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-xs text-muted-foreground">Dedicated to child development</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Our Family?</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            At Good Shepherd Pre-School, we are committed to nurturing the whole child – mind, body, and spirit. Contact
            us today to learn more about our programs and schedule a visit.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contact Us
            </a>
            <a
              href="/events"
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition"
            >
              View Events
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
