 "use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminSidebar from "@/components/admin-sidebar"
import AdminHeader from "@/components/admin-header"
import PhotoUpload from "@/components/photo-upload"
import VideoUpload from "@/components/video-upload"
import ResourceUpload from "@/components/resource-upload"

type TabType = "photos" | "videos" | "resources"

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<TabType>("photos")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check authentication
    const checkAuth = async () => {
      const token = localStorage.getItem("adminToken")

      if (!token) {
        router.push("/admin/login")
        return
      }

      try {
        const response = await fetch("/api/auth/validate", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (response.ok) {
          const data = await response.json()
          if (data.valid) {
            setIsAuthenticated(true)
          } else {
            localStorage.removeItem("adminToken")
            localStorage.removeItem("adminUsername")
            router.push("/admin/login")
          }
        } else {
          localStorage.removeItem("adminToken")
          localStorage.removeItem("adminUsername")
          router.push("/admin/login")
        }
      } catch (error) {
        console.error("Auth check failed:", error)
        router.push("/admin/login")
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [router])

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Verifying authentication...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} open={sidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />

        <main className="flex-1 overflow-auto">
          {activeTab === "photos" && <PhotoUpload />}
          {activeTab === "videos" && <VideoUpload />}
          {activeTab === "resources" && <ResourceUpload />}
        </main>
      </div>
    </div>
  )
}
