'use client';

import { AuthPushButton } from '@/src/components/button';
import { PageIntroCard } from '@/src/components/cards/page.card';
import Container from '@/src/components/design/container';
import SectionTitle from '@/src/components/design/title.design';
import { AddVideoDialog } from '@/src/components/forms/add-video.from';
import { AuthVideoSection } from '@/src/components/pages/sections/auth-video.section';
import { GallerySection } from '@/src/components/pages/sections/gallery.section';
import { useState } from 'react';

const Page = () => {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  return (
    <>
      <Container>
        <PageIntroCard
          title="Thư Viện"
          content="Khám phá bộ sưu tập hình ảnh và video của chúng tôi"
        />

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('photos')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                activeTab === 'photos'
                  ? 'bg-main text-white shadow-sm'
                  : 'text-main hover:text-gray-700 border border-main'
              }`}
            >
              Hình Ảnh
            </button>
            <button
              onClick={() => setActiveTab('videos')}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                activeTab === 'videos'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Video
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'photos' && (
          <div>
            <SectionTitle name="Bài Viết" />
            <GallerySection resource="post" />

            <div className="pt-5">
              <SectionTitle name="Danh Mục" />
              <GallerySection resource="category" />
            </div>
          </div>
        )}

        {activeTab === 'videos' && (
          <div>
            <div className="flex justify-between">
              <SectionTitle name="Video" />
              <AuthPushButton
                onClick={() => setIsCreateDialogOpen(!isCreateDialogOpen)}
                label="Thêm Video"
              />
            </div>
            <AuthVideoSection />
          </div>
        )}
      </Container>

      <AddVideoDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />
    </>
  );
};

export default Page;
