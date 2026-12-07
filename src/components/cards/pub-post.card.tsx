import { PubPostCardProps } from '@/src/types/types/message/message.type';
import Link from 'next/link';
import { CustomImage } from '../design/image.component';

export const PubPostCardProb: React.FC<PubPostCardProps> = ({
  id,
  title,
  slug,
  content,
  date,
  author,
  image,
}) => {
  return (
    <Link
      href={`/donation/${slug}`}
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
        <div className="text-gray-500 text-sm">
          {author} • {date}
        </div>
        <h3 className="text-lg font-semibold my-2">{title}</h3>
        <p className="text-gray-700 text-sm line-clamp-4">{content}</p>
      </div>
    </Link>
  );
};
