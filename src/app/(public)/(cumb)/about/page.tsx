import { AboutClient } from '@/src/components/pages/page/about';
import { generatePageMetadata } from '@/src/constants';

export const metadata = generatePageMetadata({
  title: 'Giới Thiệu',
  description: 'Tìm hiểu về lịch sử và sứ mệnh của chúng tôi',
  path: '/about',
});

export default function Page() {
  return <AboutClient />;
}
