import { PostCardProps } from '@/src/types';
import Link from 'next/link';
import React from 'react';
import { CustomImage } from '../../design/image.component';

const PostProb: React.FC<PostCardProps> = ({
  id,
  title,
  content,
  date,
  author,
  slug,
  category,
  image,
  href,
}) => {
  return (
    <Link
      href={`/${href}/${slug}`}
      key={id}
      className="rounded-lg shadow-lg overflow-hidden bg-white transform transition-transform duration-300 hover:scale-105 hover:text-amber-500"
    >
      <div className="relative h-48 w-full">
        <CustomImage
          src={image || '/img/logo_default.png'}
          alt={title}
          fill
          priority={false} // Bỏ 'priority' để LazyLoad hoạt động đúng
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover rounded-t-lg"
        />
      </div>

      {/* Nội dung bài viết */}
      <div className="p-4">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs bg-primary-800 font-bold text-white rounded-full px-2 py-1">
            {category}
          </span>
        </div>
        <p className="text-gray-500 text-sm">
          {author} • {date}
        </p>
        <h3 className="text-lg font-semibold my-2">{title}</h3>
        <p className="text-gray-700 text-sm line-clamp-4">{content}</p>
      </div>
    </Link>
  );
};

export default React.memo(PostProb);
