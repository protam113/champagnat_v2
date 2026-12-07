'use client';

import Container from '@/src/components/design/container';
import Heading from '@/src/components/design/heading.design';
import { CustomImage } from '@/src/components/design/image.component';
import Contact from '@/src/components/forms/contact.form';
import PubPostSections from '@/src/components/pages/sections/pub-post.section';
import { DonationList } from '@/src/libs/response/donationLib';
import { useState } from 'react';

const Page = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshKey] = useState(0);

  const filters = {
    page: currentPage,
    status: 'show',
  };

  const { donations, isLoading, isError, pagination } = DonationList(
    currentPage,
    filters,
    refreshKey
  );

  return (
    <Container className="min-h-screen  p-6" width="md:max-w-8xl  max-w-8xl">
      <div className="mb-16">
        <div className="text-center">
          <Heading name="Quyên góp cho những mục tiêu tốt đẹp" />
        </div>

        <div className="pt-10 space-y-6 text-lg text-gray-700 max-w-3xl mx-auto">
          <p className="transition-all duration-300 transform hover:scale-105">
            &#34;Mỗi hành động của bạn là một phần tạo dựng nên niềm hy vọng,
            một câu chuyện mới bắt đầu, và một bước đi vững chắc trên con đường
            thay đổi thế giới. &#34;
          </p>
          <p className="transition-all duration-300 transform hover:scale-105">
            Chúng tôi luôn nỗ lực hỗ trợ cộng đồng gặp khó khăn, từ việc cung
            cấp học bổng cho học sinh nghèo đến việc xây dựng cơ sở hạ tầng và
            chăm sóc sức khỏe cho những người cần giúp đỡ. Chúng tôi tin rằng
            những hành động nhỏ, những đóng góp giản dị sẽ tạo nên sự khác biệt
            lớn lao trong cuộc sống của người khác.
          </p>
          {/* Thêm câu chuyện cảm hứng */}
          <p className="font-semibold text-lg text-primary-600 mt-4">
            Cùng chung tay, bạn có thể là người thay đổi số phận của một ai đó!
          </p>
        </div>

        <div className="flex justify-center mt-8">
          <div className="relative group rounded-lg">
            <CustomImage
              src="/img/banner.png"
              alt="Quyên góp"
              className=" transition-all duration-500 transform group-hover:scale-105"
              width={800}
              height={400}
            />
            <div className="absolute  inset-0 bg-black opacity-50 group-hover:opacity-0 transition-all duration-300"></div>
            <div className="absolute bottom-5 left-5 text-white font-semibold text-lg transition-all duration-300 transform group-hover:translate-y-4 rounded-lg">
              Cùng Bạn Thực Hiện Những Điều Tốt Đẹp
            </div>
          </div>
        </div>
      </div>
      <PubPostSections
        href="donation"
        data={donations}
        isLoading={isLoading}
        isError={isError}
        pagination={pagination}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        title="HÀNH TRÌNH QUYÊN GÓP CỦA CHÚNG TÔI"
      />

      <Contact />
    </Container>
  );
};

export default Page;
