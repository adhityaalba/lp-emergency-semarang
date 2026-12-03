import './style.css';
import './jelajah.css';
import { assetUrl } from '../lib/asset-storage.mjs';

export const viewport = { themeColor: '#0a6cf0', width: 'device-width', initialScale: 1 };
export const metadata = {
  icons: { icon: assetUrl('/assets/img/favicon.webp'), apple: assetUrl('/assets/img/favicon.webp') },
};

export default function RootLayout({ children }) {
  return <html lang="id" className="js">
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    </head>
    <body>{children}</body>
  </html>;
}
