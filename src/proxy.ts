import { getToken } from "next-auth/jwt";
import {
    NextResponse,
    type MiddlewareConfig,
    type NextRequest,
} from "next/server";
import { RouteConfig, routes } from "./utils/routes";

const routeByPath = new Map<string, RouteConfig>(
  routes.map((route) => [route.path, route]),
);

const reservedSingleSegments = new Set(
  routes
    .map((route) => route.path.split("/").filter(Boolean)[0]?.toLowerCase())
    .filter((segment): segment is string => Boolean(segment)),
);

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
  const isPublicSlugBudgetCandidate =
    segments.length === 2 &&
    segments[1]?.toLowerCase() === "budget" &&
    !!firstSegment &&
    !reservedSingleSegments.has(firstSegment);
  const isPublicSlugReviewCandidate =
    (segments.length === 2 || segments.length === 3) &&
    segments[1]?.toLowerCase() === "review" &&
    !!firstSegment &&
    !reservedSingleSegments.has(firstSegment);

  const route = routeByPath.get(path);

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // Usuário não autenticado
  if (!token) {
    if (
      route?.isPublic ||
      isPublicSlugCandidate ||
      isPublicSlugBudgetCandidate ||
      isPublicSlugReviewCandidate
    ) {
      return NextResponse.next();
    } else {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = REDIRECT_WHEN_UNAUTHED;
      return NextResponse.redirect(redirectUrl);
    }
  }

  // Usuário autenticado em rota pública que deve redirecionar
  if (route?.isPublic && route.whenAuthed === "redirect") {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/dashboard";
    return NextResponse.redirect(redirectUrl);
  }

  // Evita variações inválidas em rotas reservadas de segmento único.
  if (isReservedSingleSegment && !route) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/dashboard";
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config: MiddlewareConfig = {
  matcher: ["/((?!api|_next|favicon.ico|sitemap.xml|robots.txt|og.png).*)"],
};
