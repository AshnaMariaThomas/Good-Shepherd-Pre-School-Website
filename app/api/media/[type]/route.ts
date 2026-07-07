import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { writeFile, unlink, readdir, stat, mkdir, rename } from "fs/promises";

export const dynamic = "force-dynamic";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ type: string }> }
) {
    const { type } = await params;
    const validTypes = ["video", "photo", "resource"];

    if (!validTypes.includes(type)) {
        return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    const directoryPath = path.join(process.cwd(), "public", "media", type);

    try {
        await mkdir(directoryPath, { recursive: true });
        const files = await readdir(directoryPath);

        const fileList = await Promise.all(
            files.map(async (file) => {
                const filePath = path.join(directoryPath, file);
                const stats = await stat(filePath);
                return {
                    id: file, // Use filename as ID for simplicity
                    name: file,
                    url: `/media/${type}/${file}`,
                    size: parseFloat((stats.size / (1024 * 1024)).toFixed(2)), // Size in MB
                    uploadedAt: stats.birthtime.toISOString().split("T")[0],
                    type: type === "video" ? "video" : type === "photo" ? "image" : "file", // Simple type mapping
                };
            })
        );

        return NextResponse.json(fileList);
    } catch (error) {
        console.error("Error reading directory:", error);
        return NextResponse.json(
            { error: "Failed to list files" },
            { status: 500 }
        );
    }
}

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ type: string }> }
) {
    const { type } = await params;
    const validTypes = ["video", "photo", "resource"];

    if (!validTypes.includes(type)) {
        return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
        return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = file.name.replace(/\s+/g, "-"); // Simple sanitization
    const uniqueFilename = `${Date.now()}-${filename}`;
    const filePath = path.join(process.cwd(), "public", "media", type, uniqueFilename);

    try {
        await writeFile(filePath, buffer);
        return NextResponse.json({
            id: uniqueFilename,
            name: uniqueFilename,
            url: `/media/${type}/${uniqueFilename}`,
            size: parseFloat((file.size / (1024 * 1024)).toFixed(2)),
            uploadedAt: new Date().toISOString().split("T")[0]
        });
    } catch (error) {
        console.error("Error saving file:", error);
        return NextResponse.json({ error: "Failed to save file" }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ type: string }> }
) {
    const { type } = await params;
    const validTypes = ["video", "photo", "resource"];

    if (!validTypes.includes(type)) {
        return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    const { searchParams } = new URL(request.url);
    const filename = searchParams.get("filename");

    if (!filename) {
        return NextResponse.json({ error: "Filename is required" }, { status: 400 });
    }

    const filePath = path.join(process.cwd(), "public", "media", type, filename);

    try {
        await unlink(filePath);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error deleting file:", error);
        return NextResponse.json(
            { error: "Failed to delete file" },
            { status: 500 }
        );
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ type: string }> }
) {
    const { type } = await params;
    const validTypes = ["video", "photo", "resource"];

    if (!validTypes.includes(type)) {
        return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    }

    try {
        const body = await request.json();
        const { oldFilename, newFilename } = body;

        if (!oldFilename || !newFilename) {
            return NextResponse.json({ error: "Old and new filenames are required" }, { status: 400 });
        }

        const oldPath = path.join(process.cwd(), "public", "media", type, oldFilename);
        const newPath = path.join(process.cwd(), "public", "media", type, newFilename);

        // Rename file
        await rename(oldPath, newPath);

        return NextResponse.json({
            success: true,
            name: newFilename,
            url: `/media/${type}/${newFilename}`
        });

    } catch (error) {
        console.error("Error renaming file:", error);
        return NextResponse.json(
            { error: "Failed to rename file" },
            { status: 500 }
        );
    }
}
