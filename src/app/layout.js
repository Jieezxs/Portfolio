import { Poppins } from 'next/font/google';
import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata = {
  title: 'Benjie Saniel | Portfolio',
  description: 'ADV Web Development Portfolio',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <ThemeProvider>
          <Navbar />
          <main className="max-w-7xl w-full mx-auto px-6 py-12 flex-1 flex items-center">
            {children}
          </main>
          <Footer ownerName="Player" />
        </ThemeProvider>
      </body>
    </html>
  );
}