import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
const authToken = request.cookies.get("authToken")?.value;

if (!authToken ) {
  return NextResponse.redirect(new URL("/login", request.url));
}

return NextResponse.next();
}
