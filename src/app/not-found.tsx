'use client';

import { useRouter } from 'next/navigation';
import { FC } from 'react';
import { CustomImage } from '../components/design/image.component';

const NotFoundPage: FC = () => {
  const router = useRouter();
  const goToHome = () => {
    router.back();
  };
  return (
    <section className="bg-primary-900">
      <div className="container min-h-screen px-6 py-8 mx-auto lg:flex lg:items-center lg:gap-12">
        <div className="wf-ull lg:w-1/2">
          <p className="text-sm font-medium text-blue-500 dark:text-blue-400">
            404 error
          </p>
          <h1 className="mt-3 text-20 font-semibold text-primary-100  md:text-24">
            Không tìm thấy trang
          </h1>
          <p className="mt-4 text-gray-200">
            Rất tiếc, trang bạn đang tìm kiếm không tồn tại. Bạn trở về trang
            trước đó hoặc đi tới trang chủ
          </p>

          <div className="flex items-center mt-6 gap-x-3">
            <button
              onClick={goToHome}
              className="flex items-center  bg-white hover:font-bold justify-center w-1/2 px-5 py-2 text-sm text-main transition-colors duration-200  border border-gray-200 rounded-lg gap-x-2 sm:w-auto "
            >
              <span>Trở về</span>
            </button>
          </div>
        </div>

        <div className="relative w-full mt-12 lg:w-1/2 lg:mt-0">
          <CustomImage
            className="w-full max-w-lg lg:mx-auto"
            src="/logo.svg"
            alt=""
            height={400}
            width={400}
          />
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
