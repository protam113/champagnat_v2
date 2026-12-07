import Script from 'next/script';
import { Toaster } from 'sonner';
import '../assets/styles/globals.css';
import { AuthInitializer } from '../components/auth/AuthInitializer';
import { JsonLd } from '../components/JsonLd';
import {
  metadata as siteMetadata,
  viewport as siteViewport,
} from '../constants/appInfos';
import ReactQueryProvider from '../providers/ReactQuery.provider';

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://hcm03.vstorage.vngcloud.vn" />
        <link rel="dns-prefetch" href="https://hcm03.vstorage.vngcloud.vn" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <JsonLd />
      </head>
      <body>
        <ReactQueryProvider>
          <AuthInitializer />
          {children}
          <Toaster position="top-right" richColors />
        </ReactQueryProvider>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-QX57RQTN54"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QX57RQTN54');
          `}
        </Script>
        <Script id="add-mdl-class" strategy="lazyOnload">
          {`document.documentElement.classList.add('mdl-js');`}
        </Script>
      </body>
    </html>
  );
}
