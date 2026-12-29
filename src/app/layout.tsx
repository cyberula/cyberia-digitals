import "./globals.css";

/**
 * Root layout: only imports global styles and passes through to the
 * locale-scoped layout at `app/[locale]/layout.tsx`, which owns <html> and <body>.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
