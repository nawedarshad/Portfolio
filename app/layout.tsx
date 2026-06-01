import type { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nawed Arshad — Builder, Engineer & Entrepreneur',
  description: 'Full Stack Developer & Entrepreneur building products that scale. Founder of Edulama. Available for startups, high-growth companies, and ambitious projects.',
  keywords: ['Full Stack Developer', 'Entrepreneur', 'React', 'Next.js', 'Startup', 'Nawed Arshad'],
  authors: [{ name: 'Nawed Arshad' }],
  creator: 'Nawed Arshad',
  openGraph: {
    title: 'Nawed Arshad — Builder, Engineer & Entrepreneur',
    description: 'Full Stack Developer & Entrepreneur building products that scale.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var saved = localStorage.getItem('theme');
                var isDark = saved ? saved === 'dark' : true;
                if (isDark) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-[family-name:var(--font-space)] antialiased`} style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}