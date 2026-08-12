import type { Metadata } from "next";
import ReactDOM from "react-dom";
import { NavBar } from "@/components/nav-bar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grid Reflex",
  description: "React the instant the lights go out.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  ReactDOM.preconnect("https://fonts.googleapis.com");
  ReactDOM.preconnect("https://fonts.gstatic.com", { crossOrigin: "anonymous" });

  return (
    <html lang="en" className="h-full">
      <body className="bg-grid-noise flex min-h-full flex-col">
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,400..900&display=swap"
        />
        <NavBar />
        {children}
      </body>
    </html>
  );
}
