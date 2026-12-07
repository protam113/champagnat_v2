'use client';

import { Icons } from '@/src/assets/icons';
import { Dialog, DialogContent } from '@/src/components/ui/dialog';
import { DialogTitle } from '@radix-ui/react-dialog';
import { useState } from 'react';
import { CustomImage } from './image.component';

interface ImagePreviewProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

export function ImagePreview({
  src,
  alt,
  width,
  height,
  className = '',
}: ImagePreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <div
        className={`relative cursor-pointer group ${className}`}
        onClick={() => setIsOpen(true)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CustomImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="rounded-md transition-opacity group-hover:opacity-75"
        />
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-md transition-all">
            <span className="text-white font-medium text-sm px-3 py-1 bg-black/60 rounded-md">
              Preview
            </span>
          </div>
        )}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent
          className="max-w-4xl bg-white w-full p-0 overflow-hidden"
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">{alt}</DialogTitle>
          <button
            onClick={() => setIsOpen(false)}
            className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-white/90 p-2"
          >
            <Icons.X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </button>
          <div className="relative w-full h-full flex items-center justify-center p-6">
            <CustomImage
              src={src}
              alt={alt}
              width={1200}
              height={800}
              className="max-w-full max-h-[80vh] object-contain rounded-md"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
