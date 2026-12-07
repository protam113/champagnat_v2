import { CustomImageProps } from '@/src/types';
import Image from 'next/image';

export function CustomImage({
  imageKey,
  src,
  alt = 'Image',
  width = 800,
  height = 600,
  fill, // ← destructure ra, không để trong ...rest
  sizes,
  loading,
  quality = 60,
  priority = false,
  className,
  fetchPriority,
  placeholder,
  blurDataURL,
  ...rest
}: CustomImageProps) {
  const autoSizes =
    sizes || (fill ? '100vw' : `(max-width: 768px) 100vw, ${width}px`);

  const isExternal = typeof src === 'string' && src.startsWith('http');
  const autoPlaceholder = placeholder || (isExternal ? 'empty' : 'blur');
  const autoBlur =
    blurDataURL ||
    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2YwZjBmMCIvPjwvc3ZnPg==';

  return (
    <Image
      key={imageKey}
      src={src}
      alt={alt}
      {...(fill ? { fill: true } : { width, height })} // ← không bao giờ có cả 2
      sizes={autoSizes}
      quality={quality}
      priority={priority}
      loading={priority ? undefined : (loading ?? 'lazy')}
      placeholder={autoPlaceholder}
      blurDataURL={autoPlaceholder === 'blur' ? autoBlur : undefined}
      className={className}
      fetchPriority={fetchPriority}
      {...rest}
    />
  );
}
