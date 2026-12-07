import { DocumentClient } from '@/src/components/pages/page/document';
import { generatePageMetadata } from '@/src/constants';

export const metadata = generatePageMetadata({
  title: 'Tài Liệu',
  description:
    'Tài liệu của hội dòng cung cấp thông tin về sứ mệnh, giáo lý và hoạt động của hội',
  path: '/documents',
});

export default function Page() {
  return <DocumentClient />;
}
