import type { Metadata, Viewport } from 'next';

export const appInfo = {
  logo: '/logo_c.svg',
  title: 'Hội Dòng Anh Em Đức Maria - Marists Champagnat Việt Nam',
  description:
    'Hội Dòng Anh Em Đức Maria (Marist Brothers) tại Việt Nam - Cộng đoàn tu sĩ Công giáo dành trọn đời cho sứ mệnh giáo dục và truyền giáo, theo gương Thánh Marcellin Champagnat',
  domain: 'https://hoidonganhemducmaria.com',
  ogImage: '/resize.jpg',
  themeColor: '#ffffff',
  keywords: [
    'Hội Dòng Anh Em Đức Maria',
    'Marist Brothers',
    'Marists Champagnat',
    'Marcellin Champagnat',
    'tu sĩ công giáo',
    'giáo dục công giáo',
    'dòng tu Việt Nam',
    'truyền giáo',
    'đức tin công giáo',
    'giáo hội công giáo Việt Nam',
  ],
};

export const metadata: Metadata = {
  title: appInfo.title,
  description: appInfo.description,
  keywords: appInfo.keywords,
  applicationName: appInfo.title,
  generator: 'Next.js',

  icons: {
    icon: appInfo.logo,
    apple: appInfo.logo,
    shortcut: appInfo.logo,
  },

  openGraph: {
    type: 'website',
    title: appInfo.title,
    description: appInfo.description,
    siteName: appInfo.title,
    url: appInfo.domain,
    images: [
      {
        url: appInfo.ogImage,
        width: 1200,
        height: 630,
        alt: appInfo.title,
      },
    ],
    locale: 'vi_VN',
  },

  twitter: {
    card: 'summary_large_image',
    title: appInfo.title,
    description: appInfo.description,
    images: [appInfo.ogImage],
    creator: '@marists_champagnat',
    site: '@marists_champagnat',
  },

  alternates: {
    canonical: appInfo.domain,
    languages: {
      'en-US': `${appInfo.domain}/en`,
      'vi-VN': `${appInfo.domain}`,
    },
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  verification: {
    google: 'DHscGD5w7gIke_3M9XpkRVleQLuva4RO7BrrE4YvC4c',
    yandex: 'cc89c2e7c496f9c9',
  },
  category: 'religion',
  creator: 'Hội Dòng Anh Em Đức Maria',
  publisher: 'Hội Dòng Anh Em Đức Maria',

  authors: [
    {
      name: 'Hội Dòng Anh Em Đức Maria',
      url: appInfo.domain,
    },
  ],

  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },

  metadataBase: new URL(appInfo.domain),
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: appInfo.themeColor,
};

export const siteBaseUrl = 'https://hoidonganhemducmaria.com';

export function generatePageMetadata({
  title,
  description,
  ogImage,
  path,
}: {
  title: string;
  description?: string;
  ogImage?: string;
  path: string;
}): Metadata {
  const url = `${appInfo.domain}${path}`;
  const image = ogImage ?? appInfo.ogImage;

  return {
    title: `${title} | ${appInfo.title}`,
    description: description ?? appInfo.description,
    openGraph: {
      title,
      description: description ?? appInfo.description,
      url,
      images: [`${appInfo.domain}${image}`],
    },
    alternates: {
      canonical: url,
    },
  };
}
