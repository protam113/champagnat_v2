'use client';

import { GalleryList } from '@/src/libs/response/galleyLib';
import { useState } from 'react';
import { ClipLoader } from 'react-spinners';
import { CustomImage } from '../../design/image.component';
import PaginationCustom from '../../design/pagination.design';

export const GallerySection = ({ resource }: { resource: string }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const pageSize = 9; // Define pageSize

  const filter = { resource: resource, limit: pageSize };

  const { galleries, isLoading, isError, pagination } = GalleryList(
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

  const openModal = (imageUrl: string) => {
    setSelectedImage(imageUrl);
  };

  const closeModal = () => {
    setSelectedImage(null);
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
        {galleries?.map((queueData, index) => (
          <div
            key={index}
            className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 group cursor-pointer"
            onClick={() => openModal(queueData.url)}
          >
            <CustomImage
              alt={`Image ${index + 1}`}
              src={queueData.url}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 hover:bg-black/40 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
              <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Preview
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-8 items-center space-x-2">
        <PaginationCustom
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/40 bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white text-2xl font-bold z-10 hover:text-gray-300 transition-colors"
            >
              ×
            </button>
            <CustomImage
              alt="Preview"
              src={selectedImage}
              width={800}
              height={600}
              className="object-contain max-w-full max-h-[90vh] rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
};
