import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale, Locale, localeCookie } from "./app/i18n";

const fromAcceptLanguage = (header: string | null): Locale => {
    if (!header) return defaultLocale;
    const preferred = header
        .split(",")
        .map((part) => {
            const [tag, q] = part.trim().split(";q=");
            return { lang: tag.split("-")[0].toLowerCase(), q: q ? Number(q) : 1 };
        })
        .sort((a, b) => b.q - a.q)
        .find((entry) => isLocale(entry.lang));
    return preferred ? (preferred.lang as Locale) : defaultLocale;
};

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname === "/") {
        const saved = request.cookies.get(localeCookie)?.value;
        const locale = isLocale(saved)
            ? saved
            : fromAcceptLanguage(request.headers.get("accept-language"));
        return NextResponse.redirect(new URL(`/${locale}`, request.url));
    }

    // Visiting a language page remembers it, so the header selector sticks.
    const response = NextResponse.next();
    const locale = pathname.slice(1);
    if (isLocale(locale)) {
        response.cookies.set(localeCookie, locale, {
            path: "/",
            maxAge: 60 * 60 * 24 * 365,
            sameSite: "lax",
        });
    }
    return response;
}

export const config = { matcher: ["/", "/en", "/es"] };
