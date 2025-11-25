import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Noto_Kufi_Arabic } from 'next/font/google';

const kufi = Noto_Kufi_Arabic({ subsets: ['arabic'] , weight: ['400','500','600','700']});

export const metadata: Metadata = {
  title: 'Hamuza - ???? ?????? ?????????',
  description: '???? ??????? ?????? ???????? ??????? ??????????',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={kufi.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
