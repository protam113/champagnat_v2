'use client';

import { PageIntroCard } from '../../cards/page.card';
import Contact from '../../forms/contact.form';
import PostSections from '../sections/post.section';
import RecentPosts from '../sections/recent.card';

export const NewsClient = () => {
  return (
    <div>
      <PageIntroCard
        title="Tin Tức"
        content="Cập nhật những tin tức mới nhất, đồng hành cùng nhịp sống của cộng đồng."
      />
      <div className="mt-6">
        <RecentPosts type="news" href="news" />
      </div>
      <PostSections href="news" type="news" />

      <Contact />
    </div>
  );
};
