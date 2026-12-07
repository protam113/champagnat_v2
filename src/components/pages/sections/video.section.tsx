'use client';

import { VideoList } from '@/src/libs/response/galleyLib';
import { getYoutubeId, getYoutubeThumbnail } from '@/src/utils';
import { useState } from 'react';
import { ClipLoader } from 'react-spinners';
import { CustomImage } from '../../design/image.component';
import PaginationCustom from '../../design/pagination.design';

export const VideoSection = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(9);
  const filter = { pageSize: pageSize };

  const { videos, isLoading, isError, pagination } = VideoList(
    currentPage,
    filter,
    0
  );

  const totalPages = Math.ceil((pagination?.total || 0) / pageSize);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const openYouTubeVideo = (videoUrl: string) => {
    window.open(videoUrl, '_blank');
  };

  if (isError) {
    return (
      <div className="flex justify-center items-center">
        <div className="text-gray-800 px-6 py-4 max-w-md text-center">
          <h2 className="text-lg font-semibold mb-2">Oops, có lỗi xảy ra!</h2>
          <p className="text-sm mb-4">
            Chúng tôi không thể lấy dữ liệu hình ảnh ngay bây giờ. Vui lòng thử
            lại sau.
          </p>
        </div>
      </div>
    );
  }

  if (isLoading)
    return (
      <div className="text-center">
        <ClipLoader loading={isLoading} />
      </div>
    );

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-2 pt-10">
        {videos?.map((videoData, index) => {
          const videoId = getYoutubeId(videoData.url);
          const thumbnailUrl = getYoutubeThumbnail(videoData.url);

          return (
            <div
              key={index}
              className="relative aspect-video overflow-hidden rounded-lg bg-gray-100 group cursor-pointer"
              onClick={() => openYouTubeVideo(videoData.url)}
            >
              {thumbnailUrl && videoId ? (
                <CustomImage
                  alt={`Video ${index + 1}`}
                  src={thumbnailUrl}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    // Fallback to hqdefault if maxresdefault fails
                    const target = e.target as HTMLImageElement;
                    if (target.src.includes('maxresdefault')) {
                      target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                    }
                  }}
                />
              ) : (
                <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                  <span className="text-gray-600">Video không khả dụng</span>
                </div>
              )}

              {/* Play Button Overlay */}
              <div className="absolute inset-0 bg-black/20 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                <div className="bg-red-600 rounded-full p-3 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                  <svg
                    className="w-6 h-6 text-white ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Preview Text */}
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black bg-opacity-50 px-2 py-1 rounded">
                  Xem trên YouTube
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center mt-8 items-center space-x-2">
        <PaginationCustom
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};
