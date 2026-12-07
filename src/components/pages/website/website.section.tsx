'use client';

import { WebsiteDetail } from '@/src/libs/response/websiteLib';
import { motion, useScroll, useTransform } from 'framer-motion';
import React, { useRef, useState } from 'react';
import { ClipLoader } from 'react-spinners';
import { CustomImage } from '../../design/image.component';
import { NotiPostNull } from '../../loading';
import { RichTextContent } from '../../RichTextContent';

export interface OverlayCopyProps {
  subheading: string;
  heading: string;
}

export interface TextParallaxContentProps {
  subheading: string;
  heading: string;
  children: React.ReactNode;
  image: string;
}

export const HistoryContent = ({ category }: { category: string }) => {
  const [refreshKey] = useState(0);
  const { website, isLoading, isError } = WebsiteDetail(category, refreshKey);

  if (isLoading)
    return (
      <div className="text-center">
        <ClipLoader size="20" loading={isLoading} />
      </div>
    );
  if (isError)
    return (
      <div>
        <NotiPostNull />
      </div>
    );

  return (
    <div className="w-full bg-white rounded-lg">
      <TextParallaxContent
        subheading=""
        heading={website?.title || 'Tiêu đề'}
        image={website?.media?.url || '/img/logo_default.png'}
      >
        <RichTextContent
          html={website?.content || 'Lỗi'}
          className="prose rich-text-content prose-sm max-w-none"
        />
      </TextParallaxContent>
    </div>
  );
};

const TextParallaxContent: React.FC<
  TextParallaxContentProps & { image: string }
> = ({ subheading, heading, children, image }) => {
  return (
    <div>
      <div className="relative ">
        {/* Giảm chiều cao trên mobile */}
        <StickyImage image={image} />
        <OverlayCopy heading={heading} subheading={subheading} />
      </div>
      <div className="mt-4 md:mt-8">{children}</div>
    </div>
  );
};

const StickyImage: React.FC<{ image: string }> = ({ image }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['end end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <motion.div
      ref={targetRef}
      style={{
        scale,
      }}
      className="sticky top-0 z-0 overflow-hidden rounded-xl md:rounded-3xl w-full h-[25vh] lg:h-screen"
    >
      <CustomImage
        src={image}
        alt="Sticky image"
        fill
        className="object-cover"
        sizes="50vw"
        loading="lazy"
      />

      <motion.div
        className="absolute inset-0 bg-neutral-950/30"
        style={{
          opacity,
        }}
      />
    </motion.div>
  );
};

const OverlayCopy: React.FC<OverlayCopyProps> = ({ subheading, heading }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0, 1, 0]);

  return (
    <motion.div
      style={{
        y,
        opacity,
      }}
      ref={targetRef}
      className="absolute left-0 top-0 flex h-full w-full flex-col items-center justify-center text-white px-4 md:px-0"
    >
      <p className="mb-1 md:mb-4 text-center text-sm  lg:text-3xl font-bold text-shadow-lg">
        {subheading}
      </p>
      <h1 className="bg-gray-300/50 backdrop-blur-lg p-5 lg:max-w-4xl max-w-xs font-heading  text-center text-lg  lg:text-6xl opacity-100 leading-tight text-shadow-xl">
        {heading}
      </h1>
    </motion.div>
  );
};

export default TextParallaxContent;
