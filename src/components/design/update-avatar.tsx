'use client';

import { Card, CardContent } from '@/src/components/ui';
import {
  usePresignMedia,
  useSubmitMedia,
  useUpdateAvatar,
  useUploadFile,
} from '@/src/hooks';
import { CheckCircle, FileIcon, UploadCloud } from 'lucide-react';
import React, { useRef, useState } from 'react';

type UploadStatus = 'idle' | 'preview' | 'uploading' | 'uploaded' | 'success';

interface FileUploadProps {
  onUploadSuccess?: (file: File) => void;
  onUploadError?: (error: string) => void;
  onComplete?: () => void;
  acceptedFileTypes?: string[];
  maxFileSize?: number;
}

export default function UpdateAvatar({
  onUploadSuccess,
  onUploadError,
  onComplete,
  acceptedFileTypes = ['image/jpeg', 'image/png', 'image/gif'],
  maxFileSize = 10 * 1024 * 1024,
}: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaId, setMediaId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutate: presignMedia, isPending: isPresigning } = usePresignMedia();
  const { mutate: uploadFile, isPending: isUploading } = useUploadFile();
  const { mutate: submitMedia, isPending: isSubmitting } = useSubmitMedia();
  const { mutate: updateAvatar, isPending: isUpdatingAvatar } =
    useUpdateAvatar();

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFile = (selectedFile: File): boolean => {
    if (!acceptedFileTypes.includes(selectedFile.type)) {
      onUploadError?.(
        `Invalid file type. Accepted: ${acceptedFileTypes
          .map((t) => t.split('/')[1])
          .join(', ')}`
      );
      return false;
    }
    if (selectedFile.size > maxFileSize) {
      onUploadError?.(`File size exceeds ${formatBytes(maxFileSize)}`);
      return false;
    }
    return true;
  };

  const handleFileSelect = (selectedFile: File) => {
    if (!validateFile(selectedFile)) return;

    setFile(selectedFile);
    setStatus('preview');
    setProgress(0);
    setMediaUrl(null);
    setMediaId(null);

    if (selectedFile.type.startsWith('image/')) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
    }
  };

  const handleUploadToMedia = () => {
    if (!file) return;

    setStatus('uploading');
    setProgress(10);

    const mediaType = file.type.startsWith('image/')
      ? 'image'
      : file.type.startsWith('video/')
        ? 'video'
        : undefined;

    presignMedia(
      {
        file_name: file.name,
        type: mediaType,
      },
      {
        onSuccess: (presignResponse) => {
          setProgress(30);

          uploadFile(
            {
              uploadUrl: presignResponse.upload_url,
              file: file,
            },
            {
              onSuccess: () => {
                setProgress(70);

                submitMedia(
                  { id: presignResponse.id },
                  {
                    onSuccess: (submitResponse) => {
                      setProgress(100);
                      setStatus('uploaded');
                      setMediaUrl(submitResponse.url);
                      setMediaId(submitResponse.id);
                    },
                    onError: (error) => {
                      onUploadError?.(
                        error.message || 'Failed to confirm upload'
                      );
                      setStatus('preview');
                    },
                  }
                );
              },
              onError: (error) => {
                onUploadError?.(error.message || 'Failed to upload file');
                setStatus('preview');
              },
            }
          );
        },
        onError: (error) => {
          onUploadError?.(error.message || 'Failed to get upload URL');
          setStatus('preview');
        },
      }
    );
  };

  const handleSubmitAvatar = () => {
    if (!mediaId) return;

    updateAvatar(
      { avatar_id: mediaId },
      {
        onSuccess: () => {
          setStatus('success');
          onUploadSuccess?.(file!);
          setTimeout(() => {
            onComplete?.();
          }, 1500);
        },
        onError: (error) => {
          onUploadError?.(error.message || 'Failed to update avatar');
        },
      }
    );
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileSelect(selectedFile);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const resetUpload = () => {
    setFile(null);
    setStatus('idle');
    setProgress(0);
    setMediaUrl(null);
    setMediaId(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="p-6">
        {status === 'idle' && (
          <div
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-main-600 transition-colors min-h-[280px] flex flex-col items-center justify-center"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={triggerFileInput}
          >
            <UploadCloud className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-sm text-gray-700 mb-2">
              <span className="font-semibold text-main-600">
                Click to upload
              </span>{' '}
              or drag and drop
            </p>
            <p className="text-xs text-gray-500">
              {acceptedFileTypes
                .map((t) => t.split('/')[1])
                .join(', ')
                .toUpperCase()}{' '}
              (Max {formatBytes(maxFileSize)})
            </p>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileInputChange}
              accept={acceptedFileTypes.join(',')}
            />
          </div>
        )}

        {status === 'uploading' && file && (
          <div className="text-center min-h-[280px] flex flex-col items-center justify-center">
            <div className="w-20 h-20 mx-auto mb-6 relative">
              <svg
                className="w-full h-full transform -rotate-90"
                viewBox="0 0 36 36"
              >
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  className="stroke-current text-gray-200"
                  strokeWidth="3"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  className="stroke-current text-main-600"
                  strokeWidth="3"
                  strokeDasharray="100"
                  strokeDashoffset={100 - progress}
                  style={{ transition: 'stroke-dashoffset 0.3s ease' }}
                />
              </svg>
              <FileIcon className="w-8 h-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-main-600" />
            </div>
            <p className="text-sm font-medium text-gray-900 mb-2 truncate max-w-full px-4">
              {file.name}
            </p>
            <p className="text-sm text-gray-600 font-medium">
              {progress < 30 && 'Đang lấy URL...'}
              {progress >= 30 && progress < 70 && 'Đang tải lên...'}
              {progress >= 70 && progress < 90 && 'Đang xác nhận...'}
              {progress >= 90 && progress < 100 && 'Đang cập nhật...'}
              {progress === 100 && 'Hoàn thành!'} {Math.round(progress)}%
            </p>
          </div>
        )}

        {status === 'preview' && file && (
          <div className="text-center min-h-[280px] flex flex-col items-center justify-center">
            {previewUrl && (
              <div className="w-40 h-40 mx-auto mb-4 rounded-lg overflow-hidden border-2 border-gray-200">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <p className="text-sm text-gray-700 mb-6 truncate max-w-full px-4">
              {file.name} ({formatBytes(file.size)})
            </p>

            <div className="flex gap-3 justify-center">
              <button
                onClick={handleUploadToMedia}
                disabled={isPresigning || isUploading || isSubmitting}
                className="px-6 py-2.5 text-sm font-medium border-2 text-main border-main hover:bg-main hover:text-white disabled:bg-gray-400 disabled:cursor-not-allowed rounded-lg transition-colors shadow-sm"
              >
                Tải lên
              </button>
              <button
                onClick={resetUpload}
                className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 hover:border-gray-400 rounded-lg transition-colors shadow-sm"
              >
                Hủy
              </button>
            </div>
          </div>
        )}

        {status === 'uploaded' && file && (
          <div className="text-center min-h-[280px] flex flex-col items-center justify-center">
            {previewUrl && (
              <div className="w-40 h-40 mx-auto mb-4 rounded-lg overflow-hidden border-2 border-green-200">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <p className="text-sm text-gray-700 mb-6 truncate max-w-full px-4">
              {file.name} ({formatBytes(file.size)})
            </p>

            <div className="flex gap-3 justify-center">
              <button
                onClick={handleSubmitAvatar}
                disabled={isUpdatingAvatar}
                className="px-6 py-2.5 text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed rounded-lg transition-colors shadow-sm"
              >
                Đặt làm ảnh đại diện
              </button>
              <button
                onClick={resetUpload}
                disabled={isUpdatingAvatar}
                className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 hover:border-gray-400 rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Hủy
              </button>
            </div>
          </div>
        )}

        {status === 'success' && file && (
          <div className="text-center min-h-[280px] flex flex-col items-center justify-center">
            <CheckCircle className="w-20 h-20 mx-auto mb-6 text-green-500" />
            <p className="text-lg font-semibold text-green-600 mb-2">
              Ảnh đại diện đã được cập nhật!
            </p>
            <p className="text-sm text-gray-600">
              Sẽ đóng lại trong giây lát...
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
