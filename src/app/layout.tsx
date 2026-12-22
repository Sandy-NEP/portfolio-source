import type { Metadata } from 'next';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import { ThemeProvider } from '@/context/ThemeContext';
import { OWNER } from '@/data/portfolio';
import './globals.css';

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${OWNER.name} — ${OWNER.role}`,
    template: `%s — ${OWNER.name}`,
  },
  description: OWNER.heroTagline,
  icons: {
    icon: '/favicon.svg',
  },
};

const themeInitScript = `
(function() {
  try {
    var mode = localStorage.getItem('portfolio-theme-mode');
    var preset = localStorage.getItem('portfolio-theme-preset');
    document.documentElement.dataset.theme = (mode === 'light' || mode === 'dark') ? mode : 'dark';
    document.documentElement.dataset.accent = preset || 'canopy';
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.dataset.accent = 'canopy';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" data-accent="canopy" suppressHydrationWarning className={`${figtree.variable} ${bricolage.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
