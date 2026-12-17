import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClassHub · nauka bez stresu",
  description: "ClassHub — matematyka, język niemiecki, podstawy informatyki i programowanie aplikacji internetowych w jednym miejscu.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const themeScript = `try{var t=localStorage.getItem('lern-theme');if(t!=='ciemny')t='zeszyt';document.documentElement.setAttribute('data-theme',t);localStorage.setItem('lern-theme',t)}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl" data-theme="zeszyt" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
