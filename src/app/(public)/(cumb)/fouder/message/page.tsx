'use client';

import { PageIntroCard } from '@/src/components/cards/page.card';
import Contact from '@/src/components/forms/contact.form';
import PubPostSections from '@/src/components/pages/sections/pub-post.section';
import { MessageList } from '@/src/libs/response/messageLib';
import { useState } from 'react';

const Page = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshKey] = useState(0);

  const filters = {
    page: currentPage,
    status: 'show',
  };

  const { messages, isLoading, isError, pagination } = MessageList(
    currentPage,
    filters,
    refreshKey
  );

  return (
    <main>
      <PageIntroCard
        title="Thư Đấng Sáng Lập"
        content="Lắng nghe những chia sẻ từ người sáng lập về tầm nhìn và sứ mệnh của chúng tôi."
      />

      <PubPostSections
        href="fouder/message"
        data={messages}
        isLoading={isLoading}
        isError={isError}
        pagination={pagination}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        title="THƯ ĐẤNG SÁNG LẬP"
      />

      <Contact />
    </main>
  );
};

export default Page;
