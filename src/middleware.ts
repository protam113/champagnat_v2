import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Skip API routes - để rewrites xử lý
  if (path.startsWith('/api')) {
    console.log('[PROXY] Skipping API route:', path);
    return NextResponse.next();
  }

  const isAuthenticatedCookie = request.cookies.get('isAuthenticated')?.value;
  const isAuthenticated = isAuthenticatedCookie === 'true';

  // Chỉ check auth cho các trang bắt đầu với /portal
  const isProtectedRoute = path.startsWith('/portal');

  const guestOnlyPages = ['/login', '/auth/login', '/auth/forgot_password'];
  const isGuestOnlyPage = guestOnlyPages.includes(path);

  // Nếu đã đăng nhập và truy cập trang guest-only, redirect về home
  if (isAuthenticated && isGuestOnlyPage) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Chỉ yêu cầu đăng nhập cho các route được bảo vệ (/portal/*)
  if (!isAuthenticated && isProtectedRoute) {
    return NextResponse.redirect(
      new URL(`/login?from=${encodeURIComponent(path)}`, request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - api (API routes - handled by rewrites)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, images, fonts (static assets)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|otf)).*)',
  ],
};
