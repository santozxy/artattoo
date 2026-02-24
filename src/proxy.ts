import { getToken } from "next-auth/jwt";
import {
  NextResponse,
  type MiddlewareConfig,
  type NextRequest,
} from "next/server";

type PublicRoute = {
  path: string;
  whenAuthed: "redirect" | "not-redirect";
  matchSubPaths?: boolean;
};

const publicRoutes: PublicRoute[] = [
  { path: "/login", whenAuthed: "redirect" },
  { path: "/register", whenAuthed: "not-redirect" },
  { path: "/", whenAuthed: "not-redirect", matchSubPaths: true },
  { path: "/policy-and-privacy", whenAuthed: "not-redirect" },
  { path: "/terms", whenAuthed: "not-redirect" },
  { path: "", whenAuthed: "not-redirect", matchSubPaths: true },
] as const;

const REDIRECT_WHEN_UNAUTHED = "/login";

export default async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  const publicRoute = publicRoutes.find((route) => {
    if (route.matchSubPaths) {
      return (
        path.startsWith(route.path + "/") ||
        (route.path === "" && path.split("/").length === 2)
      );
    }
    return route.path === path;
  });

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // Usuário não autenticado
  if (!token) {
    if (publicRoute) {
      return NextResponse.next();
    } else {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = REDIRECT_WHEN_UNAUTHED;
      return NextResponse.redirect(redirectUrl);
    }
  }

  // Usuário autenticado em rota pública que deve redirecionar
  if (publicRoute && publicRoute.whenAuthed === "redirect") {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/dashboard";
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config: MiddlewareConfig = {
  matcher: ["/((?!api|_next|favicon.ico|sitemap.xml|robots.txt|og.png).*)"],
};
