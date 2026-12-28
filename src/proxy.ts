import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (/^\/(en|fr)(\/|$)/.test(pathname)) return NextResponse.next();
  const first = request.headers.get("accept-language")?.trim().toLowerCase() ?? "";
  const url = request.nextUrl.clone();
  url.pathname = `/${first.startsWith("fr") ? "fr" : "en"}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|.*\\..*|opengraph-image|icon).*)"] };
