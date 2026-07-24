import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const title = "R. Oliveira — Arquivo de Sistemas";
const description =
  "Portfólio full-stack em formato de arquivo investigativo: projetos, stack e trajetória profissional.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const socialImage = new URL("/og.png", base).toString();

  return {
    metadataBase: base,
    title,
    description,
    alternates: { canonical: base },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: base,
      title,
      description,
      siteName: "Arquivo de Sistemas",
      images: [{ url: socialImage, width: 1536, height: 1024, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
