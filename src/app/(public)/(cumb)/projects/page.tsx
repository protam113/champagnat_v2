'use client';

import Container from '@/src/components/design/container';
import Heading from '@/src/components/design/heading.design';
import Contact from '@/src/components/forms/contact.form';
import { NotiPostError } from '@/src/components/loading';
import PubPostSections from '@/src/components/pages/sections/pub-post.section';
import { EventList } from '@/src/libs/response/eventLib';
import { useState } from 'react';

const Page = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshKey] = useState(0);
  const filter = {
    status: 'show',
  };
  const { events, isLoading, isError, pagination } = EventList(
    currentPage,
    filter,
    refreshKey
  );

  if (isError) return <NotiPostError />;

  return (
    <Container className="  p-6" width="md:max-w-8xl  max-w-8xl">
      <Heading name="Dòng Chảy Hoạt Động & Sự Kiện" />
      <div className="mt-8">
        <PubPostSections
          href="projects"
          data={events}
          isLoading={isLoading}
          isError={isError}
          pagination={pagination}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          title="CÁC SỰ KIỆN SẮP VÀ ĐANG DIỄN RA"
        />
      </div>
      <Contact />
    </Container>
  );
};

export default Page;
