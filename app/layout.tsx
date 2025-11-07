import type { Metadata } from 'next';
import ClientLayout from '@/components/ClientLayout';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'فروشگاه اینترنتی',
  description: 'فروشگاه اینترنتی مدرن با Next.js و TypeScript',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}

