import { Poppins } from 'next/font/google';
import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';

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
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}