'use client';

import { BannerList } from '@/src/libs/response/bannerLib';
import { PostList } from '@/src/libs/response/postLib';
import { BannerResponse } from '@/src/types';
import { formatSmartDate } from '@/src/utils';
import Link from 'next/link';
import { memo, useEffect, useMemo, useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaLongArrowAltRight } from 'react-icons/fa';
import { Slide } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css'; // Thêm style cho slideshow
import { MoonLoader } from 'react-spinners';
import { CustomImage } from '../../design/image.component';
import { NotiPostError } from '../../loading';
import { NewSekelton } from '../../loading/news.loading';

const NewHero = () => {
  const [currentPage] = useState(1);
  const [refreshKey] = useState(0);
  const [slideItems, setSlideItems] = useState(4);

  const filters = {
    type: 'news',
  };
  const { posts, isLoading, isError } = PostList(
    currentPage,
    filters,
    refreshKey
  );
  const dataSource = useMemo(() => posts, [posts]);

  const [isClient, setIsClient] = useState(false);

  const slides = [];
  if (dataSource) {
    for (let i = 0; i < posts.length; i += slideItems) {
      slides.push(posts.slice(i, i + slideItems));
    }
  }

  useEffect(() => {
    setIsClient(true); // Đảm bảo rằng code chỉ chạy trên client

    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setSlideItems(1); // Mobile: 1 bài mỗi slide
      } else if (window.innerWidth <= 1024) {
        setSlideItems(2); // Tablet: 2 bài mỗi slide
      } else {
        setSlideItems(4); // Desktop: 4 bài mỗi slide
      }
    };

    window.addEventListener('resize', handleResize);

    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  if (!isClient) {
    return null;
  }

  // Hiển thị khi đang tải
  if (isLoading) {
    return <NewSekelton />;
  }

  // Hiển thị khi có lỗi
  if (isError) {
    return null;
  }
  return (
    <div className="relative cursor-pointer">
      <div
        className="rounded-lg -bottom-10 w-3/4 absolute left-1/2 transform -translate-x-1/2 bg-primary-800 px-3 min-h-[200px]"
        style={{
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.25)', // Điều chỉnh độ mờ và hướng của shadow
        }}
      >
        <Slide
          easing="ease"
          autoplay={true}
          duration={4000}
          transitionDuration={1000}
          arrows={true}
          prevArrow={
            <div
              style={{
                width: '20px',
                height: '20px',
                fontSize: '14px',
                color: 'white',
              }}
            >
              {<FaArrowLeft />}
            </div>
          }
          nextArrow={
            <div
              style={{
                width: '20px',
                height: '20px',
                fontSize: '14px',
                color: 'white',
              }}
            >
              {<FaArrowRight />}
            </div>
          }
        >
          {slides.map((slide, index) => (
            <div className="flex flex-wrap justify-between px-4" key={index}>
              {slide.map((news, newsIndex) => (
                <div
                  className="bg-primary-800 p-2 lg:p-4 w-full sm:w-1/2 md:w-1/4"
                  key={newsIndex}
                >
                  <p className="text-gray-300 text-xs font-bold">
                    {formatSmartDate(news.created_at)}
                  </p>
                  <p className="w-max rounded-xl bg-primary-400 text-white text-xs mt-1 mb-3 py-1 px-3">
                    {news.category.title}
                  </p>
                  <p
                    className="text-white text-sm font-bold truncate overflow-hidden"
                    style={{ maxHeight: '35px', lineHeight: '1.20em' }}
                  >
                    {news.title}
                  </p>
                  <hr className="border-t border-white mt-2 mb-3" />
                  <Link
                    href={`/news/${news.slug}`}
                    className="relative flex items-center gap-1 text-primary-100 group"
                  >
                    <i>Tiếp tục đọc</i>{' '}
                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-1/2"></span>
                    <FaLongArrowAltRight className="arrow-icon transform transition-transform duration-300 group-hover:translate-x-2" />
                  </Link>
                </div>
              ))}
            </div>
          ))}
        </Slide>
      </div>
    </div>
  );
};

const Hero = () => {
  const [refreshKey] = useState(0);

  const filter = {};

  const { banners, isLoading, isError } = BannerList(1, filter, refreshKey);

  const queueData: BannerResponse[] = Array.isArray(banners) ? banners : [];

  if (isLoading) {
    return (
      <div className="flex pt-10 items-center justify-center">
        <MoonLoader size={18} />
      </div>
    );
  }

  if (isError) {
    return <NotiPostError />;
  }

  return (
    <div className="relative w-full h-4/5 pb-24 lg:pb-16">
      <Slide
        easing="ease"
        autoplay={true}
        duration={3000}
        transitionDuration={1000}
        prevArrow={
          <div
            style={{
              width: '20px',
              height: '20px',
              fontSize: '14px',
              color: 'white',
            }}
          >
            <FaArrowLeft />
          </div>
        }
        nextArrow={
          <div
            style={{
              width: '20px',
              height: '20px',
              fontSize: '14px',
              color: 'white',
            }}
          >
            <FaArrowRight />
          </div>
        }
      >
        {queueData.map((banner, index) => (
          <div key={banner.id} className="each-slide brightness-75">
            <div className="relative w-full h-[250px] lg:h-[400px]">
              <CustomImage
                src={banner.media?.url || 'img/banner_1.jpg'}
                alt={`Banner Image ${banner.id}`}
                className="object-cover w-full h-full"
                fill
                priority={index === 0}
                fetchPriority={index === 0 ? 'high' : 'low'}
              />
            </div>
          </div>
        ))}
      </Slide>

      {/* Phần tin tức */}
      <NewHero />
    </div>
  );
};

export default memo(Hero);
