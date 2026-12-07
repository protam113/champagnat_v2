'use client';

import { PageIntroCard } from '@/src/components/cards/page.card';
import Contact from '@/src/components/forms/contact.form';
import PostSections from '@/src/components/pages/sections/post.section';
import RecentPosts from '@/src/components/pages/sections/recent.card';

export const MissionClient = () => {
  return (
    <main>
      <PageIntroCard
        title="Sứ Vụ"
        content="Tìm hiểu về những giá trị cốt lõi và mục tiêu chúng tôi hướng đến."
      />
      <div className="mt-6">
        <RecentPosts type="mission" href="missions" />
      </div>
      <PostSections href="missions" type="mission" />

      <Contact />
    </main>
  );
};
