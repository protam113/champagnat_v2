'use client';

import Container from '@/src/components/design/container';
import { HistoryContent } from '@/src/components/pages/website/website.section';

const Page = () => {
  return (
    <Container className="min-h-screen p-6" width="md:max-w-8xl  max-w-8xl">
      <div className=" py-10">
        <HistoryContent category="giai-doan-dao-tao" />
      </div>
    </Container>
  );
};

export default Page;
