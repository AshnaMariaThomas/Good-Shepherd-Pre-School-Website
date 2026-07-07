import { NextRequest, NextResponse } from "next/server";

// This should match the sessions Map from login route
// In production, use a proper session store (Redis, database, etc.)
declare global {
    var authSessions: Map<string, { username: string; createdAt: number }> | undefined;
}

// Use global to persist sessions across hot reloads in development
if (!global.authSessions) {
    global.authSessions = new Map();
}

const sessions = global.authSessions;

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get("authorization");
        const token = authHeader?.replace("Bearer ", "");

        if (!token) {
            return NextResponse.json(
                { valid: false, error: "No token provided" },
                { status: 401 }
            );
        }

        const session = sessions.get(token);

        if (!session) {
            return NextResponse.json(
                { valid: false, error: "Invalid or expired token" },
                { status: 401 }
            );
        }

        // Check if session is expired (24 hours)
        const SESSION_DURATION = 24 * 60 * 60 * 1000;
        if (Date.now() - session.createdAt > SESSION_DURATION) {
            sessions.delete(token);
            return NextResponse.json(
                { valid: false, error: "Session expired" },
                { status: 401 }
            );
        }

        return NextResponse.json({
            valid: true,
            username: session.username,
        });
    } catch (error) {
        console.error("Validation error:", error);
        return NextResponse.json(
            { valid: false, error: "Internal server error" },
            { status: 500 }
        );
    }
}
