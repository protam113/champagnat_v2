'use client';

import { PageIntroCard } from '@/src/components/cards/page.card';
import Contact from '@/src/components/forms/contact.form';
import PostSections from '@/src/components/pages/sections/post.section';
import RecentPosts from '@/src/components/pages/sections/recent.card';

export const DocumentClient = () => {
  return (
    <main>
      <PageIntroCard
        title="Tài Liệu"
        content="Tài liệu của hội dòng cung cấp thông tin về sứ mệnh và hoạt động của hội."
      />
      <div className="mt-6">
        <RecentPosts type="document" href="documents" />
      </div>
      <PostSections href="documents" type="document" />

      <Contact />
    </main>
  );
};
