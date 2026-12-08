import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Lato } from 'next/font/google';

const inter = Lato({
  subsets: ['latin'],
  weight: '300',
});

export const metadata: Metadata = {
  title: 'Vrgorski Pub Kviz',
  description: 'Poredak i statistika kviz lige.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hr">
      <body className="bg-background text-foreground min-h-screen flex flex-col {inter.className}">
        <Header />
        <div className="grow">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
