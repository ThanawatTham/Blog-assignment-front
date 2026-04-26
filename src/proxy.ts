import { auth } from '@/lib/auth/auth';
import { NextResponse } from 'next/server';

const protectedRoutes = ['/admin'];
const publicRoutes = ['/admin/login'];

export const proxy = auth((req) => {
  const pathname = req.nextUrl.pathname;
  const isAuthenticated = !!req.auth;

  const isPublicRoute = publicRoutes.some((el) =>
    el === '/' ? pathname === el : pathname.startsWith(el),
  );

  const isProtectedRoute =
    !isPublicRoute &&
    protectedRoutes.some((el) =>
      el === '/' ? pathname === el : pathname.startsWith(el),
    );

  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL('/admin/login', req.url));
  }

  if (isPublicRoute && isAuthenticated) {
    return NextResponse.redirect(new URL('/admin', req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
