"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Upload, X, Check, Trash2, Edit2 } from "lucide-react"

interface UploadedPhoto {
  id: string
  name: string
  size: number
  url: string
  uploadedAt: string
}

export default function PhotoUpload() {
  const [photos, setPhotos] = useState<UploadedPhoto[]>([])
  const [dragActive, setDragActive] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const [isLoading, setIsLoading] = useState(false)

  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState("")
  const [previewPhoto, setPreviewPhoto] = useState<UploadedPhoto | null>(null)

  useEffect(() => {
    fetchPhotos()
  }, [])

  const fetchPhotos = async () => {
    try {
      const response = await fetch("/api/media/photo")
      if (response.ok) {
        const data = await response.json()
        setPhotos(data)
      }
    } catch (error) {
      console.error("Failed to fetch photos:", error)
    }
  }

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
    handleFiles(files)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files) handleFiles(files)
  }

  const handleFiles = async (files: FileList) => {
    setIsLoading(true)
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      if (file.type.startsWith("image/")) {
        const formData = new FormData()
        formData.append("file", file)

        try {
          const response = await fetch("/api/media/photo", {
            method: "POST",
            body: formData,
          })

          if (response.ok) {
            const newPhoto = await response.json()
            setPhotos((prev) => [newPhoto, ...prev])
          }
        } catch (error) {
          console.error("Failed to upload photo:", error)
        }
      }
    }
    setIsLoading(false)
  }

  const removePhoto = async (photo: UploadedPhoto) => {
    if (confirm("Are you sure you want to delete this photo?")) {
      try {
        // Since we don't have a real DB, we use the filename (which is mapped to id or name) to delete
        // The API delete expects a filename query param
        const filename = photo.name
        const response = await fetch(`/api/media/photo?filename=${encodeURIComponent(filename)}`, {
          method: "DELETE",
        })

        if (response.ok) {
          setPhotos((prev) => prev.filter((p) => p.id !== photo.id))
        } else {
          alert("Failed to delete photo")
        }
      } catch (error) {
        console.error("Error deleting photo:", error)
        alert("Error deleting photo")
      }
    }
  }

  const startEditing = (photo: UploadedPhoto) => {
    setEditingId(photo.id)
    // Strip extension for editing
    setEditName(photo.name.replace(/\.[^/.]+$/, ""))
  }

  const saveEdit = async () => {
    if (editingId && editName.trim()) {
      try {
        const photoToEdit = photos.find(p => p.id === editingId)
        if (!photoToEdit) return

        // Preserve extension
        const originalExt = photoToEdit.name.split('.').pop()
        let newFilename = editName
        if (originalExt && !newFilename.endsWith(`.${originalExt}`)) {
          newFilename = `${newFilename}.${originalExt}`
        }

        const response = await fetch("/api/media/photo", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            oldFilename: photoToEdit.name,
            newFilename: newFilename
          })
        })

        if (response.ok) {
          const updatedData = await response.json()
          setPhotos((prev) => prev.map(p => {
            if (p.id === editingId) {
              return {
                ...p,
                id: updatedData.name, // Update ID as it is filename based
                name: updatedData.name,
                url: updatedData.url
              }
            }
            return p
          }))
          setEditingId(null)
        } else {
          alert("Failed to rename photo")
        }
      } catch (error) {
        console.error("Failed to rename:", error)
        alert("Failed to rename photo")
      }
    }
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">Upload Photos</h1>

        {/* Upload Area */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-lg p-12 text-center transition mb-8 ${dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary hover:bg-primary/5"
            }`}
        >
          <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-xl font-bold text-foreground mb-2">Drag and drop your photos here</h2>
          <p className="text-muted-foreground mb-4">or click to select files</p>
          <button
            onClick={() => fileInput.current?.click()}
            disabled={isLoading}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-semibold transition disabled:opacity-50"
          >
            {isLoading ? "Uploading..." : "Select Photos"}
          </button>
          <input ref={fileInput} type="file" multiple accept="image/*" onChange={handleChange} className="hidden" />
        </div>

        {/* Uploaded Photos List */}
        <div className="bg-white rounded-lg shadow-sm border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-bold text-foreground">Uploaded Photos ({photos.length})</h2>
          </div>

          {photos.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-muted-foreground">No photos uploaded yet</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="rounded-lg border border-border overflow-hidden hover:shadow-md transition group"
                >
                  <div
                    className="relative overflow-hidden h-48 bg-gray-200 cursor-pointer"
                    onClick={() => setPreviewPhoto(photo)}
                  >
                    <img
                      src={photo.url}
                      alt={photo.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
                  </div>

                  <div className="p-3">
                    {editingId === photo.id ? (
                      <div className="flex items-center gap-1 mb-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="flex-1 px-2 py-1 text-sm border border-primary rounded-md focus:outline-none"
                          autoFocus
                          onClick={(e) => e.stopPropagation()}
                        />
                        <button
                          onClick={(e) => { e.stopPropagation(); saveEdit(); }}
                          className="p-1 bg-green-100 text-green-700 rounded-md hover:bg-green-200"
                        >
                          <Check size={14} />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); setEditingId(null); }}
                          className="p-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex justify-between items-start mb-2">
                        <p className="font-medium text-foreground text-sm truncate flex-1" title={photo.name}>{photo.name.replace(/\.[^/.]+$/, "")}</p>
                        <button
                          onClick={(e) => { e.stopPropagation(); startEditing(photo); }}
                          className="text-blue-600 hover:bg-blue-50 p-1 rounded transition opacity-0 group-hover:opacity-100"
                          title="Rename"
                        >
                          <Edit2 size={14} />
                        </button>
                      </div>
                    )}

                    <div className="flex justify-between items-center mt-auto">
                      <span className="text-xs text-muted-foreground">{photo.size} MB</span>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 text-xs text-green-600">
                          <Check size={14} /> Uploaded
                        </span>
                        <button
                          onClick={(e) => { e.stopPropagation(); removePhoto(photo); }}
                          className="text-red-500 hover:text-red-700 p-1 opacity-0 group-hover:opacity-100 transition"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox / Preview Modal */}
      {previewPhoto && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4" onClick={() => setPreviewPhoto(null)}>
          <div className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setPreviewPhoto(null)}
              className="absolute top-4 right-0 p-2 text-white/70 hover:text-white transition"
            >
              <X size={32} />
            </button>
            <img
              src={previewPhoto.url}
              alt={previewPhoto.name}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <p className="text-white mt-4 font-medium text-lg">{previewPhoto.name}</p>
          </div>
        </div>
      )}
    </div>
  )
}
