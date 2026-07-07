"use client"
import Link from "next/link"
import { Images, Video, LogOut, FileText } from "lucide-react"

interface AdminSidebarProps {
  activeTab: string
  setActiveTab: (tab: any) => void
  open: boolean
}

export default function AdminSidebar({ activeTab, setActiveTab, open }: AdminSidebarProps) {
  const menuItems = [
    { id: "photos", label: "Upload Photos", icon: Images },
    { id: "videos", label: "Upload Videos", icon: Video },
    { id: "resources", label: "Upload Resources", icon: FileText },
  ]

  return (
    <div
      className={`${open ? "w-64" : "w-0"} bg-primary text-white transition-all duration-300 overflow-hidden flex flex-col`}
    >
      <div className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === item.id ? "bg-white/20 border-l-4 border-accent" : "hover:bg-white/10"
                }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <Link href="/" className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition">
          <LogOut size={20} />
          <span className="font-medium">Back to Site</span>
        </Link>
      </div>
    </div>
  )
}
