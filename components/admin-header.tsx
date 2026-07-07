"use client"
import { Menu, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

interface AdminHeaderProps {
  setSidebarOpen: (open: boolean) => void
  sidebarOpen: boolean
}

export default function AdminHeader({ setSidebarOpen, sidebarOpen }: AdminHeaderProps) {
  const router = useRouter()
  const [username, setUsername] = useState("")

  useEffect(() => {
    setUsername(localStorage.getItem("adminUsername") || "Admin")
  }, [])

  const handleLogout = async () => {
    const token = localStorage.getItem("adminToken")

    if (token) {
      try {
        await fetch("/api/auth/login", {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
      } catch (error) {
        console.error("Logout error:", error)
      }
    }

    localStorage.removeItem("adminToken")
    localStorage.removeItem("adminUsername")
    router.push("/")
  }

  return (
    <header className="bg-white border-b border-border h-16 flex items-center justify-between px-6 shadow-sm">
      <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg transition">
        <Menu size={24} className="text-foreground" />
      </button>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-foreground">Welcome, {username}</span>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition font-medium"
          title="Logout"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  )
}
