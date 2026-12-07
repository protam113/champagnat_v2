'use client';

import { Icons } from '@/src/assets/icons';
import AuthHeading from '@/src/components/design/auth_heading.design';
import Container from '@/src/components/design/container';
import { HistoryContent } from '@/src/components/pages/website/website.section';
import { useRouter } from 'next/navigation';

const Page = () => {
  const router = useRouter();

  return (
    <Container
      className="min-h-screen bg-white rounded-lg p-6"
      width="md:max-w-8xl  max-w-8xl"
    >
      {' '}
      <div className="flex items-center justify-between text-gray-500 text-sm">
        <AuthHeading name="Các giai đoạn đào tạo" desc="" />

        <button
          onClick={() =>
            router.push(`/portal/monastery/training-stages/update`)
          }
          className="px-4 py-2 flex items-center bg-blue-500 text-white rounded-md shadow-md hover:bg-primary-500 transition whitespace-nowrap"
        >
          <Icons.PencilIcon size={16} className="mr-2" />
          Chỉnh Sửa
        </button>
      </div>
      <div className=" py-10">
        <HistoryContent category="giai-doan-dao-tao" />
      </div>
    </Container>
  );
};

export default Page;
