'use client';

import { BackButton } from '@/src/components/button';
import { InstrucCard } from '@/src/components/cards/instruc.card';
import AuthHeading from '@/src/components/design/auth_heading.design';
import Container from '@/src/components/design/container';
import UpdateFile from '@/src/components/design/upload.design';
import { PostCategorySelect } from '@/src/components/selects/category.select';
import { RichTextEditor } from '@/src/components/tiptap/rich-text-editor';
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Textarea,
} from '@/src/components/ui';
import { useCreatePost } from '@/src/hooks';
import { CreatePostDTO, CreatePostSchema } from '@/src/types/dtos';
import { zodResolver } from '@hookform/resolvers/zod';
import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const Page = () => {
  const router = useRouter();
  const { mutate: createPost, isPending } = useCreatePost();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [uploadedImage, setUploadedImage] = useState<{
    id: string;
    url: string;
    file_name: string;
  } | null>(null);
  const [uploadKey, setUploadKey] = useState(0);

  const createPostForm = useForm<CreatePostDTO>({
    resolver: zodResolver(CreatePostSchema),
    defaultValues: {
      title: '',
      description: '',
      content: '',
      image_id: '',
      type: 'document',
      category_id: '',
    },
  });

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    createPostForm.setValue('category_id', categoryId);
  };

  const onSubmit = (data: CreatePostDTO) => {
    createPost(data, {
      onSuccess: () => {
        router.back();
      },
      onError: (error: any) => {
        console.error('Create post error:', error);
        toast.error(error.message || 'Lỗi khi tạo bài viết');
      },
    });
  };

  return (
    <Container
      className="min-h-screen bg-gray-50 p-6"
      width="md:max-w-8xl  max-w-8xl"
    >
      <div className="mb-6">
        <BackButton />
      </div>
      <div className="mx-auto flex flex-col gap-7">
        <Form {...createPostForm}>
          <form
            onSubmit={createPostForm.handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-white p-4 rounded-lg border-b-6 border-b-main shadow-sm">
              <AuthHeading
                name="   Tạo Bài Đăng Mới"
                desc=" Hãy tạo một bài đăng chi tiết với đầy đủ thông tin"
              />

              <div className="ml-4">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="bg-main w-16 lg:w-[180px] h-8 lg:h-12 text-xl font-bold hover:bg-blue-700 text-white"
                >
                  {isPending ? 'Đang Tạo...' : 'Tạo'}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 lg:col-span-9 space-y-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <FormField
                      control={createPostForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem className="md:col-span-3">
                          <FormLabel className="text-gray-900 font-medium">
                            Tiêu Đề <span className="text-red-500">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="bg-white border-gray-200 h-16"
                              placeholder="Nhập tiêu đề bài viết"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={createPostForm.control}
                      name="category_id"
                      render={() => (
                        <FormItem className="md:col-span-1">
                          <FormLabel className="text-gray-900 font-medium">
                            Danh Mục <span className="text-red-500">*</span>
                          </FormLabel>
                          <FormControl>
                            <PostCategorySelect
                              selectedCategory={selectedCategory}
                              handleCategoryChange={handleCategoryChange}
                              type="document"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <FormField
                    control={createPostForm.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-900 font-medium">
                          Mô Tả Ngắn <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            className="bg-white border-gray-200"
                            placeholder="Nhập mô tả ngắn"
                            {...field}
                            rows={6}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <FormField
                    control={createPostForm.control}
                    name="image_id"
                    render={() => (
                      <FormItem>
                        <FormLabel className="text-gray-900 font-medium">
                          Ảnh Banner
                        </FormLabel>
                        <FormControl>
                          <div>
                            {!uploadedImage ? (
                              <UpdateFile
                                key={uploadKey}
                                onUploadSuccess={(_file, mediaData) => {
                                  if (mediaData) {
                                    setUploadedImage({
                                      id: mediaData.id,
                                      url: mediaData.url,
                                      file_name: mediaData.file_name,
                                    });
                                    createPostForm.setValue(
                                      'image_id',
                                      mediaData.id
                                    );
                                  }
                                }}
                                onUploadError={(error) => {
                                  toast.error(error);
                                }}
                              />
                            ) : (
                              <div className="relative group">
                                <div className="w-full h-64 rounded-lg overflow-hidden border border-gray-200">
                                  <img
                                    src={uploadedImage.url}
                                    alt={uploadedImage.file_name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setUploadedImage(null);
                                    createPostForm.setValue('image_id', '');
                                    setUploadKey((prev) => prev + 1);
                                  }}
                                  className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                  title="Xóa ảnh"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                                <p className="text-sm text-gray-600 mt-2 truncate">
                                  {uploadedImage.file_name}
                                </p>
                              </div>
                            )}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <FormField
                    control={createPostForm.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-900 font-medium">
                          Nội Dung Chi Tiết
                        </FormLabel>
                        <FormControl>
                          <RichTextEditor
                            initialContent={field.value || ''}
                            onChange={(val) => field.onChange(val.html)}
                            className="w-full bg-white rounded-md cursor-text min-h-[300px]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="col-span-12 lg:col-span-3 ">
                <InstrucCard />
              </div>
            </div>
          </form>
        </Form>
      </div>
    </Container>
  );
};

export default Page;
