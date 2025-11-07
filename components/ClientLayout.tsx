'use client';

import ErrorBoundary from '@/components/ErrorBoundary';
import BootstrapProvider from '@/components/BootstrapProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthProvider } from '@/contexts/AuthContext';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ErrorBoundary>
          <BootstrapProvider>
            <Header />
            <main className="container my-4">{children}</main>
            <Footer />
          </BootstrapProvider>
        </ErrorBoundary>
      </AuthProvider>
    </ThemeProvider>
  );
}

