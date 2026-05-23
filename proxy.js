import { NextResponse } from 'next/server';

export function proxy(request) {
  const url = request.nextUrl.clone();
  if (url.pathname === '/Battlelobby' || url.pathname === '/battlelobby') {
    url.pathname = '/BattleLobby';
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/Battlelobby', '/battlelobby'],
};
