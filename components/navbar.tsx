"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isProgramsOpen, setIsProgramsOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = () => {
      const token = localStorage.getItem("adminToken")
      setIsAuthenticated(!!token)
    }

    checkAuth()

    // Listen for storage changes (e.g., login/logout in another tab)
    window.addEventListener("storage", checkAuth)

    // Custom event for same-tab login/logout
    window.addEventListener("authChange", checkAuth)

    return () => {
      window.removeEventListener("storage", checkAuth)
      window.removeEventListener("authChange", checkAuth)
    }
  }, [])

  return (
    <nav className="sticky top-0 z-50 bg-primary shadow-lg smooth-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative h-12 w-48 sm:w-64">
              <Image
                src="/good-shepherd-logo.png"
                alt="Good Shepherd Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          <div className="hidden md:flex gap-8 items-center">
            <Link href="/" className="text-primary-foreground hover:bg-primary-foreground/10 px-4 py-2 rounded-full smooth-transition font-medium">
              Home
            </Link>
            <div className="relative group">
              <button className="text-primary-foreground hover:bg-primary-foreground/10 px-4 py-2 rounded-full smooth-transition font-medium flex items-center gap-1">
                Programs <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-organic p-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible smooth-transition transform origin-top-left">
                <Link
                  href="/programs"
                  className="block px-4 py-3 text-foreground hover:text-primary hover:bg-primary/5 smooth-transition font-medium rounded-xl"
                >
                  All Programs
                </Link>
              </div>
            </div>
            <Link href="/about" className="text-primary-foreground hover:bg-primary-foreground/10 px-4 py-2 rounded-full smooth-transition font-medium">
              About
            </Link>
            <Link href="/resources" className="text-primary-foreground hover:bg-primary-foreground/10 px-4 py-2 rounded-full smooth-transition font-medium">
              Resources
            </Link>
            <Link href="/gallery" className="text-primary-foreground hover:bg-primary-foreground/10 px-4 py-2 rounded-full smooth-transition font-medium">
              Gallery
            </Link>
            <Link href="/contact" className="text-primary-foreground hover:bg-primary-foreground/10 px-4 py-2 rounded-full smooth-transition font-medium">
              Contact
            </Link>
            {isAuthenticated ? (
              <Link
                href="/admin"
                className="bg-accent hover:bg-accent-dark text-accent-foreground px-6 py-2.5 rounded-full smooth-transition font-medium shadow-md hover:shadow-lg transform hover:scale-105"
              >
                Admin
              </Link>
            ) : (
              <Link
                href="/admin/login"
                className="bg-accent hover:bg-accent-dark text-accent-foreground px-6 py-2.5 rounded-full smooth-transition font-medium shadow-md hover:shadow-lg transform hover:scale-105"
              >
                Login
              </Link>
            )}
          </div>

          <button
            className="md:hidden text-primary-foreground hover:text-foreground smooth-transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3 animate-in fade-in-up">
            <Link href="/" className="text-primary-foreground hover:text-foreground smooth-transition block font-medium">
              Home
            </Link>
            <div>
              <button
                onClick={() => setIsProgramsOpen(!isProgramsOpen)}
                className="w-full text-left text-primary-foreground hover:text-foreground smooth-transition block font-medium flex items-center justify-between"
              >
                Programs <ChevronDown className={`w-4 h-4 smooth-transition ${isProgramsOpen ? "rotate-180" : ""}`} />
              </button>
              {isProgramsOpen && (
                <Link
                  href="/programs"
                  className="block pl-4 text-primary-foreground hover:text-foreground smooth-transition font-medium py-2"
                >
                  All Programs
                </Link>
              )}
            </div>
            <Link href="/about" className="text-primary-foreground hover:text-foreground smooth-transition block font-medium">
              About
            </Link>
            <Link href="/resources" className="text-primary-foreground hover:text-foreground smooth-transition block font-medium">
              Resources
            </Link>
            <Link href="/gallery" className="text-primary-foreground hover:text-foreground smooth-transition block font-medium">
              Gallery
            </Link>
            <Link href="/contact" className="text-primary-foreground hover:text-foreground smooth-transition block font-medium">
              Contact
            </Link>
            {isAuthenticated ? (
              <Link
                href="/admin"
                className="bg-accent hover:bg-accent-dark text-accent-foreground px-4 py-2 rounded-lg smooth-transition block text-center font-medium"
              >
                Admin
              </Link>
            ) : (
              <Link
                href="/admin/login"
                className="bg-accent hover:bg-accent-dark text-accent-foreground px-4 py-2 rounded-lg smooth-transition block text-center font-medium"
              >
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
