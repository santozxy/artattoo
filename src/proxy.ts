import { getToken } from "next-auth/jwt";
import {
  NextResponse,
  type MiddlewareConfig,
  type NextRequest,
} from "next/server";

type PublicRoute = {
  path: string;
  whenAuthed: "redirect" | "not-redirect";
};

const publicRoutes: PublicRoute[] = [
  { path: "/login", whenAuthed: "redirect" },
  { path: "/register", whenAuthed: "not-redirect" },
  { path: "/", whenAuthed: "not-redirect" },
  { path: "/policy-and-privacy", whenAuthed: "not-redirect" },
  { path: "/terms", whenAuthed: "not-redirect" },
] as const;

const existingAppRoutes = new Set([
  "/",
  "/login",
  "/register",
  "/dashboard",
  "/appointments",
  "/budgets",
  "/clients",
  "/expenses",
  "/reports",
  "/profile",
  "/upgrade",
  "/cancel",
  "/success",
  "/unauthorized",
  "/terms",
  "/policy-and-privacy",
]);

const reservedSingleSegments = new Set([
  "login",
  "register",
  "dashboard",
  "appointments",
  "budgets",
  "clients",
  "expenses",
  "reports",
  "upgrade",
  "cancel",
  "success",
  "unauthorized",
  "profile",
  "terms",
  "policy-and-privacy",
]);

const REDIRECT_WHEN_UNAUTHED = "/login";

export default async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const segments = path.split("/").filter(Boolean);
  const isSingleSegment = segments.length === 1;
  const firstSegment = segments[0]?.toLowerCase();
  const isReservedSingleSegment =
    isSingleSegment &&
    !!firstSegment &&
    reservedSingleSegments.has(firstSegment);
  const isPublicSlugCandidate = isSingleSegment && !isReservedSingleSegment;

  const publicRoute = publicRoutes.find((route) => route.path === path);

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // Usuário não autenticado
  if (!token) {
    if (publicRoute || isPublicSlugCandidate) {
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

  // Evita que rotas reservadas (ex.: /profile ainda não implementada) caiam no [slug].
  if (isReservedSingleSegment && !existingAppRoutes.has(path)) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/dashboard";
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config: MiddlewareConfig = {
  matcher: ["/((?!api|_next|favicon.ico|sitemap.xml|robots.txt|og.png).*)"],
};
