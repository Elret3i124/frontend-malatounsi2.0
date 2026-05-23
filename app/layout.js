import './globals.css';
import { Cinzel_Decorative, Lato, Playfair_Display } from 'next/font/google';

const cinzelDecorative = Cinzel_Decorative({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-cinzel-decorative',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair-display',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata = {
  title: 'Pizza Menu',
  description: 'Menu pizza artisanale tunisienne',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${cinzelDecorative.variable} ${playfairDisplay.variable} ${lato.variable}`}>
        {children}
      </body>
    </html>
  );
}
