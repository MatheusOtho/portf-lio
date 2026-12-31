import { NextResponse, type NextRequest } from "next/server";
export function proxy(req: NextRequest) {
  const headers = new Headers(req.headers);
  headers.set("x-mo-lang", req.nextUrl.pathname === "/en" ? "en" : "pt");
  return NextResponse.next({ request: { headers } });
}
export const config = { matcher: ["/en", "/pt"] };
