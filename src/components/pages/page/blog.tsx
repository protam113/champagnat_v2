'use client';

import { PageIntroCard } from '../../cards/page.card';
import Contact from '../../forms/contact.form';
import PostSections from '../sections/post.section';
import RecentPosts from '../sections/recent.card';

export const BlogClient = () => {
  return (
    <div>
      <PageIntroCard
        title="bài viết"
        content="Bài viết không chỉ để đọc, mà còn để cảm nhận và suy ngẫm."
      />
      <div className="mt-6">
        <RecentPosts type="blog" href="blogs" />
      </div>
      <PostSections href="blogs" type="blog" />

      <Contact />
    </div>
  );
};
