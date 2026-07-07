import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";

// Use global to persist sessions across hot reloads in development
declare global {
    var authSessions: Map<string, { username: string; createdAt: number }> | undefined;
}

if (!global.authSessions) {
    global.authSessions = new Map();
}

const sessions = global.authSessions;

// Clean up old sessions (older than 24 hours)
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours
setInterval(() => {
    const now = Date.now();
    for (const [token, session] of sessions.entries()) {
        if (now - session.createdAt > SESSION_DURATION) {
            sessions.delete(token);
        }
    }
}, 60 * 60 * 1000); // Run cleanup every hour

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { username, password } = body;

        // Validate credentials against environment variables
        const adminUsername = process.env.ADMIN_USERNAME;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminUsername || !adminPassword) {
            return NextResponse.json(
                { error: "Server configuration error" },
                { status: 500 }
            );
        }

        if (username === adminUsername && password === adminPassword) {
            // Generate a session token
            const token = randomBytes(32).toString("hex");
            sessions.set(token, {
                username,
                createdAt: Date.now(),
            });

            // Create response with cookie
            const response = NextResponse.json({
                success: true,
                token,
                username,
            });

            // Set HTTP-only cookie for authentication
            response.cookies.set("adminAuth", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: SESSION_DURATION / 1000, // Convert to seconds
                path: "/",
            });

            return response;
        } else {
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            );
        }
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const authHeader = request.headers.get("authorization");
        const token = authHeader?.replace("Bearer ", "");

        if (token && sessions.has(token)) {
            sessions.delete(token);

            const response = NextResponse.json({ success: true });
            // Clear the auth cookie on logout
            response.cookies.delete("adminAuth");

            return response;
        }

        return NextResponse.json(
            { error: "Invalid token" },
            { status: 401 }
        );
    } catch (error) {
        console.error("Logout error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
