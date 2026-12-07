import { BlogClient } from '@/src/components/pages/page/blog';
import { generatePageMetadata } from '@/src/constants';

export const metadata = generatePageMetadata({
  title: 'Bài Viết',
  description:
    'Khám phá các bài viết chia sẻ về đức tin, tâm linh và cuộc sống tu trì',
  path: '/blogs',
});

export default function Page() {
  return <BlogClient />;
}
