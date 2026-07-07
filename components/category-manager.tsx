"use client"

import type React from "react"
import { useState } from "react"
import { Plus, Edit2, Trash2, X, Save, Check } from "lucide-react"

interface CategoryManagerProps {
    categories: string[]
    onUpdate: (newCategories: string[]) => void
    onClose: () => void
}

export default function CategoryManager({ categories, onUpdate, onClose }: CategoryManagerProps) {
    const [localCategories, setLocalCategories] = useState<string[]>(categories)
    const [newCategory, setNewCategory] = useState("")
    const [editingIndex, setEditingIndex] = useState<number | null>(null)
    const [editValue, setEditValue] = useState("")
    const [error, setError] = useState("")

    const handleAddOptions = (e: React.FormEvent) => {
        e.preventDefault()
        if (!newCategory.trim()) return

        if (localCategories.includes(newCategory.trim())) {
            setError("Category already exists")
            return
        }

        const updated = [...localCategories, newCategory.trim()]
        setLocalCategories(updated)
        onUpdate(updated)
        setNewCategory("")
        setError("")
    }

    const handleStartEdit = (index: number) => {
        setEditingIndex(index)
        setEditValue(localCategories[index])
        setError("")
    }

    const handleSaveEdit = () => {
        if (!editValue.trim()) return

        if (localCategories.some((c, i) => i !== editingIndex && c === editValue.trim())) {
            setError("Category already exists")
            return
        }

        const updated = [...localCategories]
        if (editingIndex !== null) {
            updated[editingIndex] = editValue.trim()
            setLocalCategories(updated)
            onUpdate(updated)
            setEditingIndex(null)
            setError("")
        }
    }

    const handleDelete = (index: number) => {
        if (confirm("Are you sure you want to delete this category?")) {
            const updated = localCategories.filter((_, i) => i !== index)
            setLocalCategories(updated)
            onUpdate(updated)
        }
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full shadow-xl">
                <div className="flex items-center justify-between p-4 border-b border-border">
                    <h2 className="text-xl font-bold text-foreground">Manage Categories</h2>
                    <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-4">
                    {/* Add New Category */}
                    <form onSubmit={handleAddOptions} className="flex gap-2 mb-6">
                        <input
                            type="text"
                            value={newCategory}
                            onChange={(e) => {
                                setNewCategory(e.target.value)
                                setError("")
                            }}
                            placeholder="New category name"
                            className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <button
                            type="submit"
                            disabled={!newCategory.trim()}
                            className="bg-primary hover:bg-primary-dark text-white px-3 py-2 rounded-lg transition disabled:opacity-50"
                        >
                            <Plus size={20} />
                        </button>
                    </form>

                    {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                    {/* List Categories */}
                    <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                        {localCategories.map((category, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg group hover:bg-gray-100 transition"
                            >
                                {editingIndex === index ? (
                                    <div className="flex items-center gap-2 flex-1">
                                        <input
                                            type="text"
                                            value={editValue}
                                            onChange={(e) => setEditValue(e.target.value)}
                                            className="flex-1 px-2 py-1 border border-primary rounded"
                                            autoFocus
                                        />
                                        <button onClick={handleSaveEdit} className="text-green-600 hover:text-green-700 p-1">
                                            <Check size={18} />
                                        </button>
                                        <button onClick={() => setEditingIndex(null)} className="text-red-500 hover:text-red-600 p-1">
                                            <X size={18} />
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <span className="font-medium text-foreground">{category}</span>
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                                            <button
                                                onClick={() => handleStartEdit(index)}
                                                className="p-1.5 text-blue-600 hover:bg-blue-100 rounded"
                                                title="Edit"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(index)}
                                                className="p-1.5 text-red-600 hover:bg-red-100 rounded"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}

                        {localCategories.length === 0 && (
                            <p className="text-center text-muted-foreground py-4">No categories found. Add one above.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
