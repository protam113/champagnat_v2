'use client';

import { BackButton } from '@/src/components/button';
import { InstrucCard } from '@/src/components/cards/instruc.card';
import AuthHeading from '@/src/components/design/auth_heading.design';
import Container from '@/src/components/design/container';
import UpdateFile from '@/src/components/design/upload.design';
import { LoadingSpin, NotiPostError } from '@/src/components/loading';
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
import { useUpdatePost } from '@/src/hooks';
import { PostDetail } from '@/src/libs';
import { UpdatePostDTO, UpdatePostSchema } from '@/src/types/dtos';
import { zodResolver } from '@hookform/resolvers/zod';
import { Trash2 } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const Page = () => {
  const { slug } = useParams();
  const postSlug = Array.isArray(slug) ? slug[0] : slug || '';
  const { post, isLoading, isError } = PostDetail(postSlug, 0);

  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [uploadedImage, setUploadedImage] = useState<{
    id: string;
    url: string;
    file_name?: string;
  } | null>(null);
  const [uploadKey, setUploadKey] = useState(0);
  const [editorKey, setEditorKey] = useState(0);

  const createPostForm = useForm<UpdatePostDTO>({
    resolver: zodResolver(UpdatePostSchema),
    defaultValues: {
      title: '',
      description: '',
      content: '',
      image_id: '',
      category_id: '',
    },
  });

  const { mutate: updatePost, isPending } = useUpdatePost(post?.id || '');

  // Điền dữ liệu từ post vào form khi component mount
  useEffect(() => {
    if (post) {
      createPostForm.reset({
        title: post.title || '',
        description: post.description || '',
        content: post.content || '',
        image_id: post.media?.id || '',
        category_id: post.category?.id || '',
      });

      // Set category
      if (post.category?.id) {
        setSelectedCategory(post.category.id);
      }

      // Set uploaded image nếu có (từ post detail không có file_name)
      if (post.media) {
        setUploadedImage({
          id: post.media.id,
          url: post.media.url,
        });
      }

      // Force re-render RichTextEditor với key mới
      setEditorKey((prev) => prev + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpin className="text-main" />
      </div>
    );
  }

  if (isError) {
    return <NotiPostError />;
  }

  if (!post) {
    return <p className="text-gray-500">Không tìm thấy bài viết nào.</p>;
  }

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    createPostForm.setValue('category_id', categoryId);
  };

  const onSubmit = (data: UpdatePostDTO) => {
    updatePost(data, {
      onSuccess: () => {
        router.push('/portal/document');
      },
      onError: (error: any) => {
        console.error('Update post error:', error);
        toast.error(error.message || 'Lỗi khi cập nhật bài viết');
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
                name="Cập Nhật Bài Đăng"
                desc="Chỉnh sửa thông tin bài đăng của bạn"
              />

              <div className="ml-4">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="bg-main w-16 lg:w-[180px] h-8 lg:h-12 text-xl font-bold hover:bg-blue-700 text-white"
                >
                  {isPending ? 'Đang Cập Nhật...' : 'Cập Nhật'}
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
                              defaultCategory={post?.category?.id}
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
                                    alt={uploadedImage.file_name || 'Banner'}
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
                                {uploadedImage.file_name && (
                                  <p className="text-sm text-gray-600 mt-2 truncate">
                                    {uploadedImage.file_name}
                                  </p>
                                )}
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
                            key={editorKey}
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
