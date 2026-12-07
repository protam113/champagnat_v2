'use client';

import {
  Button,
  Input,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/src/components/ui';
import {
  cn,
  isValidUrl,
  NODE_HANDLES_SELECTED_STYLE_CLASSNAME,
} from '@/src/utils';

import { usePresignMedia, useSubmitMedia } from '@/src/hooks';
import {
  type CommandProps,
  mergeAttributes,
  Node,
  type NodeViewProps,
  NodeViewWrapper,
  ReactNodeViewRenderer,
} from '@tiptap/react';
import {
  Grid2x2,
  LayoutGrid,
  Link,
  Loader2,
  Trash,
  Upload,
  X,
} from 'lucide-react';
import { useRef, useState } from 'react';

interface UploadedImage {
  id: string;
  url: string;
  alt: string;
}

interface SlotUploadState {
  id: string | null;
  uploadUrl: string | null;
  previewUrl: string | null;
  file: File | null;
  uploading: boolean;
}

export interface ImageGalleryOptions {
  HTMLAttributes: Record<string, any>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    imageGallery: {
      insertImageGallery: (layout?: '2x1' | '2x2') => ReturnType;
    };
  }
}

export const ImageGallery = Node.create<ImageGalleryOptions>({
  name: 'image-gallery',

  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },

  group: 'block',

  atom: true,

  addAttributes() {
    return {
      layout: {
        default: '2x2',
        parseHTML: (element) => element.getAttribute('data-layout'),
        renderHTML: (attributes) => {
          return {
            'data-layout': attributes.layout,
          };
        },
      },
      images: {
        default: [],
        parseHTML: (element) => {
          const imagesAttr = element.getAttribute('data-images');
          if (!imagesAttr) return [];
          try {
            return JSON.parse(imagesAttr);
          } catch {
            return [];
          }
        },
        renderHTML: (attributes) => {
          return {
            'data-images': JSON.stringify(attributes.images || []),
          };
        },
      },
    };
  },

  parseHTML() {
    return [{ tag: `div[data-type="${this.name}"]` }];
  },

  renderHTML({ HTMLAttributes, node }) {
    const images = node.attrs.images || [];
    const layout = node.attrs.layout || '2x2';

    return [
      'div',
      mergeAttributes(HTMLAttributes, {
        'data-type': this.name,
        'data-layout': layout,
        'data-images': JSON.stringify(images),
        class: `image-gallery ${layout === '2x1' ? 'image-gallery-2x1' : 'image-gallery-2x2'}`,
      }),
      ...images.map((img: UploadedImage) => [
        'div',
        { class: 'image-gallery-item' },
        ['img', { src: img.url, alt: img.alt }],
      ]),
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ImageGalleryComponent, {
      className: NODE_HANDLES_SELECTED_STYLE_CLASSNAME,
    });
  },

  addCommands() {
    return {
      insertImageGallery:
        (layout = '2x2') =>
        (props: CommandProps) => {
          return props.commands.insertContent({
            type: 'image-gallery',
            attrs: { layout, images: [] },
          });
        },
    };
  },
});

function ImageGalleryComponent(props: NodeViewProps) {
  const { editor, node, selected, updateAttributes } = props;
  const [isExpanded, setIsExpanded] = useState(node.attrs.images.length === 0);
  const [error, setError] = useState<string | null>(null);

  const images: UploadedImage[] = Array.isArray(node.attrs.images)
    ? node.attrs.images
    : [];
  const layout: '2x1' | '2x2' = node.attrs.layout || '2x2';
  const maxSlots = layout === '2x2' ? 4 : 2;

  const { mutate: presignMedia } = usePresignMedia();
  const { mutate: submitMedia } = useSubmitMedia();

  const handleChangeLayout = (newLayout: '2x1' | '2x2') => {
    const currentImages = images;
    const newMaxSlots = newLayout === '2x2' ? 4 : 2;

    // Nếu chuyển từ 2x2 sang 2x1 và có > 2 hình, chỉ giữ 2 hình đầu
    const updatedImages = currentImages.slice(0, newMaxSlots);

    updateAttributes({ layout: newLayout, images: updatedImages });
  };

  const handleRemoveImage = (index: number) => {
    const updatedImages = images.filter((_, i) => i !== index);
    updateAttributes({ images: updatedImages });
  };

  const handleClose = () => {
    if (images.length > 0) {
      setIsExpanded(false);
    } else {
      props.deleteNode();
    }
  };

  return (
    <NodeViewWrapper className="w-full my-4">
      <div className="relative">
        {!isExpanded && images.length > 0 ? (
          <div
            className={cn(
              'rounded-lg border-2 transition-all',
              selected && 'border-primary'
            )}
          >
            <div className="flex items-center justify-between p-2 border-b bg-muted/50">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">
                  {images.length}/{maxSlots} images
                </span>
                <div className="flex gap-1 bg-white">
                  <Button
                    size="icon"
                    variant={layout === '2x1' ? 'default' : 'ghost'}
                    className="h-7 w-7"
                    onClick={() => handleChangeLayout('2x1')}
                  >
                    <Grid2x2 className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant={layout === '2x2' ? 'default' : 'ghost'}
                    className="h-7 w-7"
                    onClick={() => handleChangeLayout('2x2')}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setIsExpanded(true)}
              >
                Edit
              </Button>
            </div>
            <div
              className={cn(
                'image-gallery p-4',
                layout === '2x1' && 'image-gallery-2x1',
                layout === '2x2' && 'image-gallery-2x2'
              )}
            >
              {images.map((img) => (
                <div key={img.id} className="image-gallery-item">
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-lg border bg-card p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">Image Gallery</h3>
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant={layout === '2x1' ? 'default' : 'ghost'}
                    className="h-7 w-7"
                    onClick={() => handleChangeLayout('2x1')}
                  >
                    <Grid2x2 className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant={layout === '2x2' ? 'default' : 'ghost'}
                    className="h-7 w-7"
                    onClick={() => handleChangeLayout('2x2')}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="text-sm text-muted-foreground mb-4">
              Layout:{' '}
              {layout === '2x1' ? '2 images (1 row)' : '4 images (2x2 grid)'}
            </div>

            <div
              className={cn(
                'image-gallery-editor max-w-full',
                layout === '2x1' && 'image-gallery-editor-2x1',
                layout === '2x2' && 'image-gallery-editor-2x2'
              )}
            >
              {Array.from({ length: maxSlots }).map((_, index) => (
                <ImageSlot
                  key={index}
                  index={index}
                  image={images[index]}
                  onImageUploaded={(img) => {
                    const updatedImages = [...images];
                    updatedImages[index] = img;
                    updateAttributes({ images: updatedImages });
                  }}
                  onImageRemoved={() => handleRemoveImage(index)}
                  presignMedia={presignMedia}
                  submitMedia={submitMedia}
                />
              ))}
            </div>

            {error && (
              <p className="mt-4 text-sm text-destructive text-center">
                {error}
              </p>
            )}

            {images.length > 0 && (
              <Button
                onClick={() => setIsExpanded(false)}
                className="w-full mt-4"
              >
                Done
              </Button>
            )}
          </div>
        )}
      </div>
    </NodeViewWrapper>
  );
}

interface ImageSlotProps {
  index: number;
  image?: UploadedImage;
  onImageUploaded: (image: UploadedImage) => void;
  onImageRemoved: () => void;
  presignMedia: any;
  submitMedia: any;
}

function ImageSlot({
  index,
  image,
  onImageUploaded,
  onImageRemoved,
  presignMedia,
  submitMedia,
}: ImageSlotProps) {
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [url, setUrl] = useState('');
  const [altText, setAltText] = useState('');
  const [urlError, setUrlError] = useState(false);
  const [uploadState, setUploadState] = useState<SlotUploadState>({
    id: null,
    uploadUrl: null,
    previewUrl: null,
    file: null,
    uploading: false,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setUploadState((prev) => ({ ...prev, file, previewUrl }));

    presignMedia(
      { file_name: file.name, type: 'image' },
      {
        onSuccess: (data: any) => {
          setUploadState((prev) => ({
            ...prev,
            id: data.id,
            uploadUrl: data.upload_url,
          }));
        },
        onError: (error: any) => {
          console.error('Presign error:', error);
        },
      }
    );
  };

  const handleUpload = async () => {
    if (!uploadState.file || !uploadState.uploadUrl || !uploadState.id) return;

    setUploadState((prev) => ({ ...prev, uploading: true }));

    try {
      const uploadResponse = await fetch(uploadState.uploadUrl, {
        method: 'PUT',
        body: uploadState.file,
        headers: { 'Content-Type': uploadState.file.type },
      });

      if (uploadResponse.status === 200 || uploadResponse.status === 201) {
        submitMedia(
          { id: uploadState.id },
          {
            onSuccess: (data: any) => {
              onImageUploaded({
                id: data.id,
                url: data.url,
                alt: altText || uploadState.file?.name || 'Image',
              });

              if (uploadState.previewUrl) {
                URL.revokeObjectURL(uploadState.previewUrl);
              }
              setUploadState({
                id: null,
                uploadUrl: null,
                previewUrl: null,
                file: null,
                uploading: false,
              });
              setAltText('');
            },
            onError: () => {
              setUploadState((prev) => ({ ...prev, uploading: false }));
            },
          }
        );
      }
    } catch (error) {
      setUploadState((prev) => ({ ...prev, uploading: false }));
    }
  };

  const handleAddUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = isValidUrl(url);
    if (!valid) {
      setUrlError(true);
      return;
    }
    if (url) {
      onImageUploaded({
        id: `url-${Date.now()}-${index}`,
        url,
        alt: altText || 'Image',
      });
      setUrl('');
      setAltText('');
    }
  };

  if (image) {
    return (
      <div className="image-gallery-slot border-solid group p-0! border! overflow-hidden">
        <img
          src={image.url}
          alt={image.alt}
          className="w-full h-full object-cover rounded-lg"
        />
        <Button
          size="icon"
          variant="destructive"
          className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity z-10"
          onClick={onImageRemoved}
        >
          <Trash className="h-3 w-3" />
        </Button>
      </div>
    );
  }

  return (
    <div className="image-gallery-slot flex flex-col">
      <Tabs
        value={activeTab}
        onValueChange={(v: any) => setActiveTab(v)}
        className="w-full flex-1 flex flex-col"
      >
        <TabsList className="grid w-full grid-cols-2 mb-2 shrink-0">
          <TabsTrigger value="upload" className="text-xs">
            <Upload className="mr-1 h-3 w-3" />
            Upload
          </TabsTrigger>
          <TabsTrigger value="url" className="text-xs">
            <Link className="mr-1 h-3 w-3" />
            URL
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="mt-0 flex-1 flex flex-col">
          {uploadState.previewUrl ? (
            <div className="space-y-2 flex flex-col">
              <div className="relative h-40 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                <img
                  src={uploadState.previewUrl}
                  alt="Preview"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <Input
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                placeholder="Alt text"
                disabled={uploadState.uploading}
                className="text-xs h-7 shrink-0"
              />
              <Button
                onClick={handleUpload}
                disabled={uploadState.uploading || !uploadState.uploadUrl}
                size="sm"
                className="w-full h-9 text-sm shrink-0 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                {uploadState.uploading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {uploadState.uploading ? 'Uploading...' : 'Upload'}
              </Button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center rounded-lg bg-blue-50">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileSelect(file);
                }}
                className="hidden"
                id={`gallery-upload-${index}`}
              />
              <label
                htmlFor={`gallery-upload-${index}`}
                className="flex cursor-pointer flex-col items-center gap-4 py-12 px-6 w-full h-full justify-center hover:bg-blue-100 rounded-lg transition-colors"
              >
                <div className="rounded-full bg-blue-600 p-4">
                  <Upload className="h-8 w-8 text-white" />
                </div>
                <p className="text-xl font-bold text-blue-600">Upload</p>
                <p className="text-sm text-gray-600 font-medium">
                  PNG, JPG, GIF
                </p>
              </label>
            </div>
          )}
        </TabsContent>

        <TabsContent value="url" className="mt-0 flex-1 flex flex-col shrink-0">
          <div className="space-y-2 flex-1 flex flex-col justify-center">
            <Input
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (urlError) setUrlError(false);
              }}
              placeholder="Image URL"
              className="text-xs h-7"
            />
            {urlError && (
              <p className="text-xs text-destructive">Invalid URL</p>
            )}
            <Input
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Alt text"
              className="text-xs h-7"
            />
            <Button
              onClick={handleAddUrl}
              size="sm"
              className="w-full h-7 text-xs"
              disabled={!url}
            >
              Add Image
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
