import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const publicPaths = ['/login', '/menu'];
const customerPaths = ['/menu', '/cart', '/track'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isCustomerPath = customerPaths.some((p) => pathname.startsWith(p));
  if (isCustomerPath) {
    return NextResponse.next();
  }

  const isPublicPath = publicPaths.some((p) => pathname.startsWith(p));
  if (isPublicPath) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|images|fonts|manifest.json).*)'],
};
