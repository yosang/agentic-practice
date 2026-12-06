import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { detectPreferredLocale, LOCALE_COOKIE } from "@/lib/i18n";

const PUBLIC_FILE = /\.[^/]+$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static assets, API routes, and Next.js internals
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/api") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Direct /en visits always render English
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;

  // Respect explicit Norwegian preference
  if (cookieLocale === "no") {
    return NextResponse.next();
  }

  // Redirect to /en if the user explicitly chose English or their browser prefers English
  const shouldUseEnglish =
    cookieLocale === "en" ||
    detectPreferredLocale(request.headers.get("accept-language")) === "en";

  if (shouldUseEnglish) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Vary", "Accept-Language, Cookie");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
