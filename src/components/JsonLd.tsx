export function JsonLd() {
  const baseUrl = 'https://hoidonganhemducmaria.com';

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ReligiousOrganization',
    name: 'Hội Dòng Anh Em Đức Maria',
    alternateName: 'Marist Brothers Vietnam',
    url: baseUrl,
    logo: `/logo_c.svg`,
    description:
      'Hội Dòng Anh Em Đức Maria (Marist Brothers) tại Việt Nam - Cộng đoàn tu sĩ Công giáo dành trọn đời cho sứ mệnh giáo dục và truyền giáo, theo gương Thánh Marcellin Champagnat',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'VN',
    },
    sameAs: [
      'https://www.facebook.com/fms.champagnat',
      'https://www.youtube.com/champagnatorg',
      'https://www.instagram.com/fms.champagnat/',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Hội Dòng Anh Em Đức Maria',
    url: baseUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
