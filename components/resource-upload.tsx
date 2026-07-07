"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Upload, X, FileText, Video, Trash2, Plus, Settings, Edit2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import CategoryManager from "./category-manager"

interface Resource {
  id: string
  title: string
  description: string
  category: string
  type: "pdf" | "video"
  file: File | null
  fileUrl: string | null
  url?: string
  downloads: number
  uploadedAt: string
}

export default function ResourceUpload() {
  const [resources, setResources] = useState<Resource[]>([])
  const [categories, setCategories] = useState<string[]>(["Worksheets", "Videos", "Parent Guides"])
  const [showCategoryManager, setShowCategoryManager] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    type: "pdf" as Resource["type"],
  })

  // Set default category when categories change or on init if empty
  useEffect(() => {
    if (!formData.category && categories.length > 0) {
      setFormData(prev => ({ ...prev, category: categories[0] }))
    }
  }, [categories, formData.category])

  useEffect(() => {
    fetchResources()
  }, [])

  const fetchResources = async () => {
    try {
      const response = await fetch("/api/resources")
      if (response.ok) {
        const data = await response.json()
        setResources(data)
      }
    } catch (error) {
      console.error("Failed to fetch resources:", error)
    }
  }

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleFileSelect = (file: File) => {
    const fileType = file.type

    // Check if editing and type matches
    if (editingId) {
      const currentResource = resources.find(r => r.id === editingId)
      if (currentResource) {
        const isPdf = fileType === "application/pdf"
        const isVideo = fileType.startsWith("video/")

        if ((currentResource.type === "pdf" && !isPdf) || (currentResource.type === "video" && !isVideo)) {
          alert(`You cannot change the file type. This resource must remain a ${currentResource.type.toUpperCase()}.`)
          return
        }
      }
    }

    if (fileType === "application/pdf") {
      setSelectedFile(file)
      setFormData((prev) => ({ ...prev, type: "pdf" }))
    } else if (fileType.startsWith("video/")) {
      setSelectedFile(file)
      setFormData((prev) => ({ ...prev, type: "video" }))
    } else {
      alert("Please select a PDF file or video file")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!formData.title.trim()) {
      alert("Please enter a title")
      return
    }
    if (!editingId && !selectedFile) {
      alert("Please select a file")
      return
    }

    if (editingId) {
      // Update metadata in database
      try {
        const response = await fetch("/api/resources", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingId,
            title: formData.title,
            description: formData.description,
            category: formData.category,
            type: formData.type,
          }),
        })

        if (response.ok) {
          const updatedResource = await response.json()
          setResources((prev) =>
            prev.map((res) => (res.id === editingId ? updatedResource : res))
          )
          setEditingId(null)
          alert("Resource updated successfully!")
        } else {
          alert("Failed to update resource")
        }
      } catch (error) {
        console.error("Update failed", error)
        alert("Failed to update resource")
      }
    } else {
      // Create new resource
      if (!selectedFile) return; // Should be caught above
      setIsLoading(true)

      const uploadFormData = new FormData()
      uploadFormData.append("file", selectedFile)

      try {
        // 1. Upload file to file storage
        const fileResponse = await fetch("/api/media/resource", {
          method: "POST",
          body: uploadFormData,
        })

        if (fileResponse.ok) {
          const uploadedFile = await fileResponse.json()

          // 2. Save metadata to database
          const metadataResponse = await fetch("/api/resources", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: formData.title,
              description: formData.description,
              category: formData.category,
              type: formData.type,
              fileUrl: uploadedFile.url,
              fileName: uploadedFile.name,
            }),
          })

          if (metadataResponse.ok) {
            const newResource = await metadataResponse.json()
            setResources((prev) => [newResource, ...prev])
            alert("Resource uploaded successfully!")
          } else {
            alert("Failed to save resource metadata")
          }
        } else {
          alert("Failed to upload file")
        }

      } catch (error) {
        console.error("Upload failed", error)
        alert("Upload failed")
      } finally {
        setIsLoading(false)
      }
    }

    // Reset form
    setFormData({
      title: "",
      description: "",
      category: categories[0] || "",
      type: "pdf",
    })
    setSelectedFile(null)
    if (fileInput.current) {
      fileInput.current.value = ""
    }
  }

  const handleEdit = (resource: Resource) => {
    setEditingId(resource.id)

    // Strip extension for editing
    const titleWithoutExt = (resource.title || resource.id).replace(/\.[^/.]+$/, "")

    setFormData({
      title: titleWithoutExt,
      description: resource.description || "",
      category: resource.category || "",
      type: resource.type
    })
    setSelectedFile(null) // Keep existing file unless changed
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setFormData({
      title: "",
      description: "",
      category: categories[0] || "",
      type: "pdf",
    })
    setSelectedFile(null)
  }

  const removeResource = async (resource: Resource) => {
    if (confirm("Are you sure you want to delete this resource?")) {
      try {
        const response = await fetch(`/api/resources?id=${encodeURIComponent(resource.id)}`, {
          method: "DELETE",
        })

        if (response.ok) {
          setResources((prev) => prev.filter((r) => r.id !== resource.id))
          if (editingId === resource.id) handleCancelEdit();
          alert("Resource deleted successfully!")
        } else {
          alert("Failed to delete resource")
        }
      } catch (error) {
        console.error("Delete failed", error)
        alert("Failed to delete resource")
      }
    }
  }

  const getFileIcon = (type: string) => {
    return type === "pdf" ? FileText : Video
  }

  const getAcceptTypes = () => {
    // Ideally depends on category or generic
    return "application/pdf,video/*"
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">Upload Resources</h1>
          <Button
            variant="outline"
            onClick={() => setShowCategoryManager(true)}
            className="flex items-center gap-2"
          >
            <Settings size={18} /> Manage Categories
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Form */}
          <div className="bg-white rounded-lg shadow-sm border border-border p-6 h-fit sticky top-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">
                {editingId ? "Edit Resource" : "Add New Resource"}
              </h2>
              {editingId && (
                <Button variant="ghost" size="sm" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="title" className="text-foreground font-semibold">
                  Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter resource title"
                  className="mt-2"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-foreground font-semibold">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Enter resource description"
                  className="mt-2 min-h-24"
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category" className="text-foreground font-semibold">
                    Category <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => {
                      setFormData((prev) => ({
                        ...prev,
                        category: value,
                      }))
                    }}
                  >
                    <SelectTrigger className="mt-2 w-full">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="type" className="text-foreground font-semibold">
                    Type
                  </Label>
                  <Input
                    id="type"
                    type="text"
                    value={formData.type.toUpperCase()}
                    className="mt-2"
                    disabled
                  />
                </div>
              </div>

              {/* File Upload Area */}
              <div>
                <Label className="text-foreground font-semibold mb-2 block">
                  File {editingId ? "(Optional)" : <span className="text-red-500">*</span>}
                </Label>
                <div
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-lg p-8 text-center transition ${dragActive
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary hover:bg-primary/5"
                    }`}
                >
                  {selectedFile ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-center gap-3">
                        {formData.type === "pdf" ? (
                          <FileText className="w-8 h-8 text-primary" />
                        ) : (
                          <Video className="w-8 h-8 text-primary" />
                        )}
                        <div className="text-left">
                          <p className="font-medium text-foreground">{selectedFile.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedFile(null)
                            if (fileInput.current) {
                              fileInput.current.value = ""
                            }
                          }}
                          className="p-1 text-red-500 hover:bg-red-50 rounded-lg transition"
                        >
                          <X size={18} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => fileInput.current?.click()}
                        className="text-sm text-primary hover:underline"
                      >
                        Change file
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
                      <h3 className="text-lg font-bold text-foreground mb-2">
                        Drag and drop your file here
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        or click to select a PDF or Video
                      </p>
                      <Button
                        type="button"
                        onClick={() => fileInput.current?.click()}
                        className="bg-primary hover:bg-primary-dark text-white"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Select File
                      </Button>
                    </>
                  )}
                  <input
                    ref={fileInput}
                    type="file"
                    accept={getAcceptTypes()}
                    onChange={handleChange}
                    className="hidden"
                  />
                </div>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary-dark text-white disabled:opacity-50" size="lg">
                <Upload className="w-4 h-4 mr-2" />
                {editingId ? "Update Resource" : (isLoading ? "Uploading..." : "Upload Resource")}
              </Button>
            </form>
          </div>

          {/* Uploaded Resources List */}
          <div className="bg-white rounded-lg shadow-sm border border-border">
            <div className="p-6 border-b border-border">
              <h2 className="text-lg font-bold text-foreground">Uploaded Resources ({resources.length})</h2>
            </div>

            {resources.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-muted-foreground">No resources uploaded yet</p>
              </div>
            ) : (
              <div className="divide-y divide-border max-h-[calc(100vh-250px)] overflow-y-auto">
                {resources.map((resource) => {
                  const Icon = getFileIcon(resource.type)
                  return (
                    <div
                      key={resource.id}
                      className={`p-6 hover:bg-gray-50 transition group ${editingId === resource.id ? 'bg-primary/5 ring-1 ring-primary' : ''}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-foreground mb-1">{(resource.title || resource.id).replace(/\.[^/.]+$/, "")}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                            {resource.description || "No description provided"}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                            <span className="px-2 py-1 bg-primary/10 text-primary rounded-full font-semibold">
                              {resource.category || "General"}
                            </span>
                            <span className="px-2 py-1 bg-gray-100 rounded-full">
                              {resource.type.toUpperCase()}
                            </span>
                            <span>{resource.downloads !== undefined ? resource.downloads : 0} downloads</span>
                            <span>Uploaded: {resource.uploadedAt}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                          <button
                            onClick={() => handleEdit(resource)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                            title="Edit resource"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => removeResource(resource)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                            title="Delete resource"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {showCategoryManager && (
        <CategoryManager
          categories={categories}
          onUpdate={setCategories}
          onClose={() => setShowCategoryManager(false)}
        />
      )}
    </div>
  )
}
