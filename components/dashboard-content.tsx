"use client"

import { useState, useEffect } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { Images, Video, FileText, Users } from "lucide-react"

const dashboardData = [
  { month: "Jan", uploads: 12, views: 2400 },
  { month: "Feb", uploads: 19, views: 2210 },
  { month: "Mar", uploads: 15, views: 2290 },
  { month: "Apr", uploads: 22, views: 2000 },
  { month: "May", uploads: 18, views: 2181 },
  { month: "Jun", uploads: 25, views: 2500 },
]

export default function DashboardContent() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const stats = [
    { label: "Total Photos", value: "1,234", icon: Images, color: "bg-primary" },
    { label: "Total Videos", value: "456", icon: Video, color: "bg-accent" },
    { label: "Resources", value: "89", icon: FileText, color: "bg-mint-green" },
    { label: "Site Visitors", value: "3.2K", icon: Users, color: "bg-blush-pink" },
  ]

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-sm border border-border hover:shadow-md transition"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                  </div>
                  <div className={`p-3 ${stat.color} rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Bar Chart */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Monthly Uploads</h2>
            {mounted && (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dashboardData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="uploads" fill="#F7E7FF" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Line Chart */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">Site Views</h2>
            {mounted && (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dashboardData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="views" stroke="#C0F2FF" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-border mt-6">
          <h2 className="text-lg font-bold text-foreground mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: "Photo uploaded", time: "2 hours ago", user: "Admin" },
              { action: "Video uploaded", time: "5 hours ago", user: "Admin" },
              { action: "Resource added", time: "1 day ago", user: "Admin" },
              { action: "News published", time: "2 days ago", user: "Admin" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 border-b border-border last:border-b-0"
              >
                <div>
                  <p className="font-medium text-foreground">{item.action}</p>
                  <p className="text-sm text-muted-foreground">{item.user}</p>
                </div>
                <span className="text-sm text-muted-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
