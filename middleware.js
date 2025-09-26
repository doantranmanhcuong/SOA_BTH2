import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const SECRET = "MY_SECRET_KEY";

export function middleware(req) {
  if (req.nextUrl.pathname.startsWith("/api/hello")) {
    const token = req.headers.get("authorization")?.split(" ")[1];

    if (!token) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    try {
      jwt.verify(token, SECRET);
      return NextResponse.next(); // cho đi tiếp
    } catch (err) {
      return NextResponse.json({ error: "Invalid token" }, { status: 403 });
    }
  }
}

export const config = {
  matcher: ["/api/hello/:path*"],
};
