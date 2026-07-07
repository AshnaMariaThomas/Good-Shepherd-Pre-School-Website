"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Upload, X, Check, Play, Edit2, Trash2 } from "lucide-react"

interface UploadedVideo {
  id: string
  name: string
  size: number
  url: string
  duration: string
  uploadedAt: string
}

export default function VideoUpload() {
  const [videos, setVideos] = useState<UploadedVideo[]>([])
  const [dragActive, setDragActive] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const [isLoading, setIsLoading] = useState(false)

  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState("")
  const [previewVideo, setPreviewVideo] = useState<UploadedVideo | null>(null)

  useEffect(() => {
    fetchVideos()
  }, [])

  const fetchVideos = async () => {
    try {
      const response = await fetch("/api/media/video")
      if (response.ok) {
        const data = await response.json()
        setVideos(data)
      }
    } catch (error) {
      console.error("Failed to fetch videos:", error)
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
      if (file.type.startsWith("video/")) {
        const formData = new FormData()
        formData.append("file", file)

        try {
          const response = await fetch("/api/media/video", {
            method: "POST",
            body: formData,
          })

          if (response.ok) {
            const newVideo = await response.json()
            // Add default duration as API doesn't extract it yet
            newVideo.duration = "0:00"
            setVideos((prev) => [newVideo, ...prev])
          }
        } catch (error) {
          console.error("Failed to upload video:", error)
        }
      }
    }
    setIsLoading(false)
  }

  const removeVideo = async (video: UploadedVideo) => {
    if (confirm("Are you sure you want to delete this video?")) {
      try {
        const filename = video.name
        const response = await fetch(`/api/media/video?filename=${encodeURIComponent(filename)}`, {
          method: "DELETE",
        })

        if (response.ok) {
          setVideos((prev) => prev.filter((v) => v.id !== video.id))
        } else {
          alert("Failed to delete video")
        }
      } catch (error) {
        console.error("Error deleting video:", error)
        alert("Error deleting video")
      }
    }
  }

  const startEditing = (video: UploadedVideo) => {
    setEditingId(video.id)
    // Strip extension for editing
    setEditName(video.name.replace(/\.[^/.]+$/, ""))
  }

  const saveEdit = async () => {
    if (editingId && editName.trim()) {
      try {
        const videoToEdit = videos.find(v => v.id === editingId)
        if (!videoToEdit) return

        // Preserve extension
        const originalExt = videoToEdit.name.split('.').pop()
        let newFilename = editName
        if (originalExt && !newFilename.endsWith(`.${originalExt}`)) {
          newFilename = `${newFilename}.${originalExt}`
        }

        const response = await fetch("/api/media/video", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            oldFilename: videoToEdit.name,
            newFilename: newFilename
          })
        })

        if (response.ok) {
          const updatedData = await response.json()
          setVideos((prev) => prev.map(v => {
            if (v.id === editingId) {
              return {
                ...v,
                id: updatedData.name, // Update ID as it is filename based
                name: updatedData.name,
                url: updatedData.url
              }
            }
            return v
          }))
          setEditingId(null)
        } else {
          alert("Failed to rename video")
        }
      } catch (error) {
        console.error("Failed to rename:", error)
        alert("Failed to rename video")
      }
    }
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">Upload Videos</h1>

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
          <h2 className="text-xl font-bold text-foreground mb-2">Drag and drop your videos here</h2>
          <p className="text-muted-foreground mb-4">or click to select files (MP4, WebM, etc.)</p>
          <button
            onClick={() => fileInput.current?.click()}
            disabled={isLoading}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-semibold transition disabled:opacity-50"
          >
            {isLoading ? "Uploading..." : "Select Videos"}
          </button>
          <input ref={fileInput} type="file" multiple accept="video/*" onChange={handleChange} className="hidden" />
        </div>

        {/* Uploaded Videos List */}
        <div className="bg-white rounded-lg shadow-sm border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-bold text-foreground">Uploaded Videos ({videos.length})</h2>
          </div>

          {videos.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-muted-foreground">No videos uploaded yet</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {videos.map((video) => (
                <div key={video.id} className="p-6 flex items-center gap-4 hover:bg-gray-50 transition group">
                  <div
                    className="relative w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 cursor-pointer overflow-hidden"
                    onClick={() => setPreviewVideo(video)}
                  >
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/60 transition">
                      <Play className="w-8 h-8 text-white" fill="white" />
                    </div>
                  </div>

                  <div className="flex-1">
                    {editingId === video.id ? (
                      <div className="flex items-center gap-2 max-w-md">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="flex-1 px-3 py-1 border border-primary rounded-md focus:outline-none"
                          autoFocus
                        />
                        <button onClick={saveEdit} className="p-1.5 bg-green-100 text-green-700 rounded-md hover:bg-green-200">
                          <Check size={16} />
                        </button>
                        <button onClick={() => setEditingId(null)} className="p-1.5 bg-red-100 text-red-700 rounded-md hover:bg-red-200">
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <h3 className="font-medium text-foreground">{video.name.replace(/\.[^/.]+$/, "")}</h3>
                    )}

                    <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                      <span>{video.size} MB</span>
                      <span>Duration: {video.duration || "0:00"}</span>
                      <span>Uploaded: {video.uploadedAt}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-sm text-green-600 mr-2">
                      <Check size={16} /> Uploaded
                    </span>
                    <button
                      onClick={() => startEditing(video)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                      title="Rename video"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => removeVideo(video)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                      title="Delete video"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Video Preview Modal */}
      {previewVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setPreviewVideo(null)}>
          <div className="bg-black rounded-lg max-w-4xl w-full overflow-hidden relative" onClick={e => e.stopPropagation()}>
            <div className="absolute top-4 right-4 z-10">
              <button onClick={() => setPreviewVideo(null)} className="p-2 bg-black/50 hover:bg-white/20 text-white rounded-full transition">
                <X size={24} />
              </button>
            </div>
            <div className="aspect-video bg-black flex items-center justify-center">
              <video
                src={previewVideo.url}
                controls
                autoPlay
                className="w-full h-full"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="p-4 bg-white">
              <h3 className="text-xl font-bold">{previewVideo.name}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
