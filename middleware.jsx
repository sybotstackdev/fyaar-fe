import { NextResponse } from 'next/server';

export function middleware(request) {
    const { pathname } = request.nextUrl;
    const token = request.cookies.get('token')?.value;

    // If user has token and visits public routes, redirect to dashboard
    if (token && (pathname === '/' || pathname === '/login')) {
        return NextResponse.redirect(new URL('/dashboard/home', request.url));
    }

    // If user doesn't have token and visits home page, redirect to login
    if (!token && pathname === '/') {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // If user doesn't have token and visits protected routes, redirect to login
    if (!token && pathname.startsWith('/dashboard')) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/',
        '/login',
        '/dashboard/:path*'
    ],
};

