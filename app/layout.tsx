import type {Metadata} from 'next';
import { Montserrat, Open_Sans } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-heading' });
const openSans = Open_Sans({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Post Graduate Diploma in ERP-SAP | NextGen Education Foundation',
  description: 'Join India\'s premier SAP training program with 100% Job Guarantee, SAP Global Certification, and Day-1 Offer Letter.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${openSans.variable} ${montserrat.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-white text-zinc-900 selection:bg-blue-700 selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
