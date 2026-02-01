import { Outfit } from "next/font/google"; // Import Outfit font
import Link from 'next/link';
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata = {
  title: "My Weather App",
  description: "Una aplicación del tiempo moderna",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={outfit.className}>
        <div className="flex flex-col min-h-screen">
          {/* Navbar: Sticky & Glassmorphic */}
          <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6 border-b border-white/20 bg-white/70 backdrop-blur-md shadow-sm">
            <div className="container mx-auto flex items-center gap-6">
              <Link href="/" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-80 transition-opacity">
                WeatherApp
              </Link>
              <div className="flex gap-6">
                <Link href="/dashboard" className="font-medium text-gray-700 hover:text-blue-600 transition-colors">
                  Dashboard
                </Link>
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <main className="flex-grow pt-24 pb-10 px-6 container mx-auto">
            {children}
          </main>

          {/* Simple Footer */}
          <footer className="py-6 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} My Weather App
          </footer>
        </div>
      </body>
    </html>
  );
}