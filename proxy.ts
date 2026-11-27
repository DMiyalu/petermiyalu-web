import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";

/** Toute adresse sans langue (ex. « / ») est redirigée vers la version française. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const aUneLangue = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (aUneLangue) return;

  request.nextUrl.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Ignore les fichiers internes de Next.js, les images et tout fichier avec extension.
  matcher: ["/((?!_next|images|files|.*\\..*).*)"],
};
