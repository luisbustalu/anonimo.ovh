import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { dictionaries, isLocale, locales } from "../i18n";
import "../globals.css";

const geistSans = localFont({
    src: "../fonts/GeistVF.woff",
    variable: "--font-geist-sans",
    weight: "100 900",
});
const geistMono = localFont({
    src: "../fonts/GeistMonoVF.woff",
    variable: "--font-geist-mono",
    weight: "100 900",
});

type Params = { params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) return {};
    return {
        ...dictionaries[lang].meta,
        alternates: {
            canonical: `/${lang}`,
            languages: { en: "/en", es: "/es", "x-default": "/" },
        },
    };
}

export default async function RootLayout({
    children,
    params,
}: Readonly<{ children: React.ReactNode }> & Params) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();

    return (
        <html lang={lang}>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
