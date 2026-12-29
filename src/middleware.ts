import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale, type Locale } from "@/lib/i18n";

function detectLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language");
  if (!header) return defaultLocale;

  const entries = header
    .split(",")
    .map((part) => {
      const [code, qPart] = part.trim().split(";");
      const base = code?.split("-")[0]?.toLowerCase() ?? "";
      const qRaw = qPart?.trim();
      const q = qRaw?.startsWith("q=") ? parseFloat(qRaw.slice(2)) : 1;
      return { base, q: Number.isFinite(q) ? q : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const entry of entries) {
    if (locales.includes(entry.base as Locale)) {
      return entry.base as Locale;
    }
  }
  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  const locale = detectLocale(request);
  const newPath = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  request.nextUrl.pathname = newPath;

  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Match all paths except static files, Next internals and API routes.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
