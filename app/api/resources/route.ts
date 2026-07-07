import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { readFile, writeFile, mkdir } from "fs/promises";

export const dynamic = "force-dynamic";

interface ResourceMetadata {
  id: string;
  title: string;
  description: string;
  category: string;
  type: "pdf" | "video";
  fileUrl: string;
  fileName: string;
  downloads: number;
  uploadedAt: string;
}

const getResourcesFilePath = () => {
  return path.join(process.cwd(), "data", "resources.json");
};

const getDataDir = () => {
  return path.join(process.cwd(), "data");
};

// GET: Fetch all resources
export async function GET() {
  try {
    await mkdir(getDataDir(), { recursive: true });
    
    const filePath = getResourcesFilePath();
    let resources: ResourceMetadata[] = [];

    try {
      const data = await readFile(filePath, "utf-8");
      resources = JSON.parse(data);
    } catch (error) {
      // File doesn't exist yet, return empty array
      resources = [];
    }

    return NextResponse.json(resources);
  } catch (error) {
    console.error("Error fetching resources:", error);
    return NextResponse.json(
      { error: "Failed to fetch resources" },
      { status: 500 }
    );
  }
}

// POST: Create new resource metadata
export async function POST(request: NextRequest) {
  try {
    await mkdir(getDataDir(), { recursive: true });

    const body = await request.json();
    const {
      title,
      description,
      category,
      type,
      fileUrl,
      fileName,
    } = body;

    if (!title || !category || !type || !fileUrl || !fileName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    let resources: ResourceMetadata[] = [];
    const filePath = getResourcesFilePath();

    try {
      const data = await readFile(filePath, "utf-8");
      resources = JSON.parse(data);
    } catch {
      resources = [];
    }

    const newResource: ResourceMetadata = {
      id: Date.now().toString(),
      title,
      description,
      category,
      type,
      fileUrl,
      fileName,
      downloads: 0,
      uploadedAt: new Date().toISOString().split("T")[0],
    };

    resources.unshift(newResource);
    await writeFile(filePath, JSON.stringify(resources, null, 2));

    return NextResponse.json(newResource, { status: 201 });
  } catch (error) {
    console.error("Error creating resource:", error);
    return NextResponse.json(
      { error: "Failed to create resource" },
      { status: 500 }
    );
  }
}

// PUT: Update resource metadata
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, title, description, category, type } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Resource ID is required" },
        { status: 400 }
      );
    }

    let resources: ResourceMetadata[] = [];
    const filePath = getResourcesFilePath();

    try {
      const data = await readFile(filePath, "utf-8");
      resources = JSON.parse(data);
    } catch {
      return NextResponse.json(
        { error: "No resources found" },
        { status: 404 }
      );
    }

    const resourceIndex = resources.findIndex((r) => r.id === id);
    if (resourceIndex === -1) {
      return NextResponse.json(
        { error: "Resource not found" },
        { status: 404 }
      );
    }

    resources[resourceIndex] = {
      ...resources[resourceIndex],
      title: title || resources[resourceIndex].title,
      description: description || resources[resourceIndex].description,
      category: category || resources[resourceIndex].category,
      type: type || resources[resourceIndex].type,
    };

    await writeFile(filePath, JSON.stringify(resources, null, 2));

    return NextResponse.json(resources[resourceIndex]);
  } catch (error) {
    console.error("Error updating resource:", error);
    return NextResponse.json(
      { error: "Failed to update resource" },
      { status: 500 }
    );
  }
}

// DELETE: Delete resource metadata
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Resource ID is required" },
        { status: 400 }
      );
    }

    let resources: ResourceMetadata[] = [];
    const filePath = getResourcesFilePath();

    try {
      const data = await readFile(filePath, "utf-8");
      resources = JSON.parse(data);
    } catch {
      return NextResponse.json(
        { error: "No resources found" },
        { status: 404 }
      );
    }

    const deletedResource = resources.find((r) => r.id === id);
    if (!deletedResource) {
      return NextResponse.json(
        { error: "Resource not found" },
        { status: 404 }
      );
    }

    resources = resources.filter((r) => r.id !== id);
    await writeFile(filePath, JSON.stringify(resources, null, 2));

    return NextResponse.json({ success: true, deletedResource });
  } catch (error) {
    console.error("Error deleting resource:", error);
    return NextResponse.json(
      { error: "Failed to delete resource" },
      { status: 500 }
    );
  }
}
