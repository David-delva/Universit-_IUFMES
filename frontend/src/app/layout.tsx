'use client';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { usePathname } from 'next/navigation';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.className} antialiased ${isAdminRoute ? 'bg-slate-950' : 'bg-[#F8F9FA]'}`}>
        {!isAdminRoute && (
          <a 
            href="#main-content" 
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-accent text-gray-900 px-4 py-2 rounded-lg font-bold z-50"
          >
            Aller au contenu principal
          </a>
        )}

        {!isAdminRoute && <Navbar />}
        
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        
        {!isAdminRoute && <Footer />}
      </body>
    </html>
  );
}
