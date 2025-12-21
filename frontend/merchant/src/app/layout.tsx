import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Open_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SafeTrip - Digital Manifest",
  description: "Secure your journey with verified digital manifests.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jakarta.variable} ${openSans.variable} antialiased min-h-screen flex flex-col`}
      >
        <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white shadow-sm md:px-12">
            <div className="text-2xl font-extrabold text-safety-blue font-heading">Safe<span className="text-caution-yellow">Trip</span></div>
        </nav>
        
        <main className="flex-grow">
            {children}
        </main>

        <footer className="bg-deep-obsidian text-slate-300 py-6 px-6 text-center text-sm">
            &copy; 2024 Safetrip Nigeria Limited.
        </footer>
      </body>
    </html>
  );
}
