"use client"

import type React from "react"
import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
        setTimeout(() => {
          setSubmitted(false)
        }, 5000)
      } else {
        const data = await response.json();
        alert(`Failed to send message: ${data.details || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-primary py-12 md:py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get Help 24/7</h1>
          <p className="text-lg text-white/90">We're here to answer your questions. Reach out to us anytime.</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 md:py-16 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Phone */}
            <div className="p-6 rounded-lg border border-border hover:border-primary hover:shadow-lg transition">
              <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Phone</h3>
              <p className="text-sm text-muted-foreground mb-1">+91 9902347107</p>
              <p className="text-sm text-muted-foreground">+91 9980080150</p>
            </div>

            {/* Email */}
            <div className="p-6 rounded-lg border border-border hover:border-primary hover:shadow-lg transition">
              <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Email</h3>
              <p className="text-sm text-muted-foreground">info@goodshepherdpreschool.in</p>
              <p className="text-sm text-muted-foreground mt-2">
                <span className="text-xs text-gray-400">Response time: 24 hours</span>
              </p>
            </div>

            {/* Address */}
            <div className="p-6 rounded-lg border border-border hover:border-primary hover:shadow-lg transition">
              <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Address</h3>
              <p className="text-sm text-muted-foreground">
                11, Sneha Villa, 1st B Main Rd
                <br />
                Hebbal, Bengaluru
                <br />
                Karnataka - 560024
              </p>
            </div>

            {/* Hours */}
            <div className="p-6 rounded-lg border border-border hover:border-primary hover:shadow-lg transition">
              <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Hours</h3>
              <p className="text-sm text-muted-foreground">Mon - Fri: 7:00 AM - 6:00 PM</p>
              <p className="text-sm text-muted-foreground">Sat - Sun: 8:00 AM - 12:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-white rounded-lg p-8 shadow-sm border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h2>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg">
                    Thank you for your message! We'll get back to you soon.
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+91"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select a subject</option>
                      <option value="Admission">Admission Inquiry</option>
                      <option value="Feedback">Feedback</option>
                      <option value="Event">Event Inquiry</option>
                      <option value="Complaint">Complaint</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Info Section */}
            <div>
              <div className="bg-primary text-white rounded-lg p-8 mb-6">
                <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
                <p className="text-white/90 mb-6">
                  Have questions about our preschool? We'd love to hear from you. Contact us through any of the methods
                  below and we'll respond as soon as possible.
                </p>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <Phone className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Call us</p>
                      <p className="text-white/80">+91 9902347107</p>
                      <p className="text-white/80">+91 9980080150</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Mail className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Email us</p>
                      <p className="text-white/80">info@goodshepherdpreschool.in</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Clock className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Open hours</p>
                      <p className="text-white/80">Monday - Friday: 7:00 AM - 6:00 PM</p>
                      <p className="text-white/80">Saturday - Sunday: 8:00 AM - 12:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-lg p-6 border border-border">
                <h3 className="font-bold text-foreground mb-4">Follow Us</h3>
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="https://www.facebook.com/@vaeghese20/?hr=1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-center font-semibold transition"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/shepgood?igsh=eHVpb3lhcDI3OHhz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-pink-500 hover:bg-pink-600 text-white rounded-lg text-center font-semibold transition"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://youtube.com/@preethiv9709?si=IKJhRlmP0DiBT9W7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-red-500 hover:bg-red-600 text-white rounded-lg text-center font-semibold transition"
                  >
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
