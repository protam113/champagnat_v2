import { endpoints, handleAPI } from '@/src/apis';
import { ERROR_MESSAGE } from '@/src/types';
import type { PresignItem } from '@/src/types/types/media/data.type';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useErrorHandler } from '../use-error-handler';

/**
 * ==========================
 * 📌 @HOOK usePresignMedia
 * ==========================
 **/

const CreatePresign = async (presignItem: PresignItem) => {
  const response = await handleAPI(
    `${endpoints.presign_s3}`,
    'POST',
    presignItem
  );
  return response.data;
};

const usePresignMedia = () => {
  const queryClient = useQueryClient();
  const { handleError } = useErrorHandler();

  return useMutation({
    mutationFn: async (presignItem: PresignItem) => {
      return CreatePresign(presignItem);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mediaPresign'] });
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

/**
 * ========== END OF @HOOK usePresignMedia ==========
 */

const SubmitPresign = async (id: string) => {
  if (!endpoints.confirm) {
    throw new Error(ERROR_MESSAGE.ENPOINT_ERROR);
  }
  const response = await handleAPI(`${endpoints.confirm(id)}`, 'POST');
  return response.data;
};

const useSubmitMedia = () => {
  const queryClient = useQueryClient();
  const { handleError } = useErrorHandler();

  return useMutation({
    mutationFn: async ({ id }: { id: string }) => {
      return SubmitPresign(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mediaSubmit'] });
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

/**
 * ========== END OF @HOOK useSubmitMedia ==========
 */

/**
 * ==========================
 * 📌 @HOOK useUploadFile
 * ==========================
 **/

const uploadFileToUrl = async (uploadUrl: string, file: File) => {
  const response = await fetch(uploadUrl, {
    method: 'PUT',
    body: file,
    headers: {
      'Content-Type': file.type,
    },
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.statusText}`);
  }

  return { success: true };
};

const useUploadFile = () => {
  const { handleError } = useErrorHandler();

  return useMutation({
    mutationFn: async ({
      uploadUrl,
      file,
    }: {
      uploadUrl: string;
      file: File;
    }) => {
      return uploadFileToUrl(uploadUrl, file);
    },
    onSuccess: () => {
      // File upload success - no backend response to handle
    },
    onError: (error) => {
      handleError(error);
    },
  });
};

/**
 * ========== END OF @HOOK useUploadFile ==========
 */

export { usePresignMedia, useSubmitMedia, useUploadFile };
