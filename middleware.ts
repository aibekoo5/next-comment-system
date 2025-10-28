import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()

  // Don't redirect API routes or static files
  if (url.pathname.startsWith("/api") || url.pathname.startsWith("/_next") || url.pathname.includes(".")) {
    return NextResponse.next()
  }

  // If the URL is not the root, rewrite it to the root
  // This allows React Router to handle all routes
  if (url.pathname !== "/") {
    url.pathname = "/"
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}
