'use client';

import { useEffect, useRef } from 'react';

interface RichTextContentProps {
  html: string;
  className?: string;
}

export function RichTextContent({ html, className }: RichTextContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    // Find all image-gallery divs
    const galleries = contentRef.current.querySelectorAll(
      'div[data-type="image-gallery"]'
    );

    galleries.forEach((gallery) => {
      const imagesAttr = gallery.getAttribute('data-images');
      const layout = gallery.getAttribute('data-layout') || '2x2';

      if (!imagesAttr) return;

      try {
        const images = JSON.parse(imagesAttr);
        if (!Array.isArray(images) || images.length === 0) return;

        // Clear existing content
        gallery.innerHTML = '';

        // Add layout class
        gallery.classList.add('image-gallery');
        gallery.classList.add(
          layout === '2x1' ? 'image-gallery-2x1' : 'image-gallery-2x2'
        );

        // Create image elements
        images.forEach((img: any) => {
          const itemDiv = document.createElement('div');
          itemDiv.className = 'image-gallery-item';

          const imgElement = document.createElement('img');
          imgElement.src = img.url;
          imgElement.alt = img.alt || 'Image';
          imgElement.className = 'w-full h-full object-cover rounded-lg';

          itemDiv.appendChild(imgElement);
          gallery.appendChild(itemDiv);
        });
      } catch (error) {
        console.error('Failed to parse gallery images:', error);
      }
    });
  }, [html]);

  return (
    <div
      ref={contentRef}
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
