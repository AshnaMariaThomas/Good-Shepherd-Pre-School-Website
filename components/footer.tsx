"use client"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Shield } from "lucide-react"

export default function Footer() {
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    // Check if admin cookie exists
    const checkAdminAuth = () => {
      const cookies = document.cookie.split(';')
      const adminCookie = cookies.find(cookie => cookie.trim().startsWith('adminAuth='))
      setIsAdmin(!!adminCookie)
    }

    checkAdminAuth()

    // Listen for storage changes (e.g., login/logout in another tab)
    window.addEventListener("storage", checkAdminAuth)

    // Custom event for same-tab login/logout
    window.addEventListener("authChange", checkAdminAuth)

    return () => {
      window.removeEventListener("storage", checkAdminAuth)
      window.removeEventListener("authChange", checkAdminAuth)
    }
  }, [])

  return (
    <footer className="bg-foreground text-white relative overflow-hidden rounded-t-[3rem] mt-8">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div className="fade-in-up">
            <Link href="/" className="inline-block mb-6 group">
              <div className="relative h-16 w-64 bg-white/10 rounded-lg p-2 backdrop-blur-sm">
                <Image
                  src="/good-shepherd-logo.png"
                  alt="Good Shepherd Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed">
              Nurturing young minds with care, creativity, and compassion since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div className="fade-in-up" style={{ animationDelay: "100ms" }}>
            <h3 className="font-bold mb-6 text-xl">Quick Links</h3>
            <div className="space-y-3 text-sm">
              <Link href="/" className="text-white/70 hover:text-white smooth-transition inline-block hover:translate-x-1">
                Home
              </Link>
              <Link href="/about" className="text-white/70 hover:text-white smooth-transition block hover:translate-x-1">
                About
              </Link>
              <Link href="/resources" className="text-white/70 hover:text-white smooth-transition block hover:translate-x-1">
                Resources
              </Link>
              <Link href="/gallery" className="text-white/70 hover:text-white smooth-transition block hover:translate-x-1">
                Gallery
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="fade-in-up" style={{ animationDelay: "200ms" }}>
            <h3 className="font-bold mb-6 text-xl">Contact</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3 hover:text-white smooth-transition text-white/70 group">
                <div className="p-2 bg-white/10 rounded-full group-hover:bg-white/20 smooth-transition">
                  <Phone size={16} />
                </div>
                <div>
                  <p>+91 9902347107</p>
                  <p>+91 9980080150</p>
                </div>
              </div>
              <div className="flex items-start gap-3 hover:text-white smooth-transition text-white/70 group">
                <div className="p-2 bg-white/10 rounded-full group-hover:bg-white/20 smooth-transition">
                  <Mail size={16} />
                </div>
                <p className="mt-1">info@goodshepherdpreschool.in</p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="fade-in-up" style={{ animationDelay: "300ms" }}>
            <h3 className="font-bold mb-6 text-xl">Follow Us</h3>
            <div className="flex gap-4 flex-wrap">
              <a
                href="https://www.facebook.com/@vaeghese20/?hr=1"
                className="p-3 bg-blue-500 rounded-full hover:scale-110 smooth-transition shadow-lg hover:shadow-xl text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/shepgood?igsh=eHVpb3lhcDI3OHhz"
                className="p-3 bg-blush-pink rounded-full hover:scale-110 smooth-transition shadow-lg hover:shadow-xl text-highlight-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://youtube.com/@preethiv9709?si=IKJhRlmP0DiBT9W7"
                className="p-3 bg-mint-green rounded-full hover:scale-110 smooth-transition shadow-lg hover:shadow-xl text-success-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="grid md:grid-cols-2 gap-4 text-sm text-white/60">
            <div>
              <p className="flex items-center gap-2 mb-2 hover:text-white smooth-transition">
                <MapPin size={16} />
                11, Sneha Villa, 1st B Main Rd, Hebbal, Bengaluru - 560024
              </p>
            </div>
            <div className="md:text-right flex flex-col md:items-end gap-3">
              <p>© 2025 Good Shepherd Preschool. All rights reserved.</p>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg smooth-transition text-white/90 hover:text-white border border-white/20 hover:border-white/30 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Shield size={16} />
                  <span className="font-medium">Admin Dashboard</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
