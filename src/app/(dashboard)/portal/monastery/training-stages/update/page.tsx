'use client';

import { BackButton } from '@/src/components/button';
import Container from '@/src/components/design/container';
import { UpdateHistoryContent } from '@/src/components/forms/update-website.form';

const Page = () => {
  return (
    <Container
      className="min-h-screen bg-gray-50 p-6"
      width="md:max-w-8xl  max-w-8xl"
    >
      <div className="mb-6">
        <BackButton />
      </div>
      <UpdateHistoryContent
        category="giai-doan-dao-tao"
        href="monastery/training-stages"
      />
    </Container>
  );
};

export default Page;
