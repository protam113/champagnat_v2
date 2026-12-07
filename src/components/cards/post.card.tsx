import { PostCardProps } from '@/src/types';
import { truncateText } from '@/src/utils';
import Link from 'next/link';
import { CustomImage } from '../design/image.component';

export const PostCardProb: React.FC<PostCardProps> = ({
  id,
  title,
  slug,
  content,
  date,
  author,
  category,
  image,
  type,
  href,
}) => {
  return (
    <Link
      href={`/${href}/${slug}`}
      className="rounded-lg shadow-xl overflow-hidden bg-white transform transition-transform duration-300 hover:scale-105 hover:text-amber-500" // Thêm hiệu ứng hover
    >
      <div className="relative h-48 w-full">
        <CustomImage
          src={image || '/img/logo_default.png'}
          alt={title}
          fill // Tương ứng với layout="fill"
          className="object-cover rounded-t-lg" // Tailwind CSS cho hình ảnh
        />
      </div>
      <div className="p-4">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-10 bg-primary-800 text-white rounded-full px-2 py-1">
            {category}
          </span>
        </div>
        <div className="text-gray-500 text-sm">
          {author} • {date}
        </div>
        <h3 className="text-lg font-semibold my-2">{title}</h3>
        <p className="text-gray-700 text-sm line-clamp-4">
          {truncateText(content, 50)}
        </p>
      </div>
    </Link>
  );
};
