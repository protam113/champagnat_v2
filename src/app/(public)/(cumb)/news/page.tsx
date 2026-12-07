import { NewsClient } from '@/src/components/pages/page/news';
import { generatePageMetadata } from '@/src/constants';

export const metadata = generatePageMetadata({
  title: 'Tin Tức',
  description: 'Tìm hiểu về tin tức  và sứ mệnh của chúng tôi',
  path: '/news',
});

export default function Page() {
  return <NewsClient />;
}
