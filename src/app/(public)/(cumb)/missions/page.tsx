import { MissionClient } from '@/src/components/pages/page/mission';
import { generatePageMetadata } from '@/src/constants';

export const metadata = generatePageMetadata({
  title: 'Sứ Vụ',
  description:
    'Tìm hiểu về những giá trị cốt lõi, sứ mệnh và mục tiêu mà chúng tôi hướng đến',
  path: '/missions',
});

export default function Page() {
  return <MissionClient />;
}
