import { CategoryType } from '../types/responses/category/data.response';
import { PostStatus } from '../types/responses/post/data.response';

export const getUserAction = (
  users: Array<{
    type: string;
    userId: string;
    user?: { firstName?: string; lastName?: string };
    actionAt: string | Date;
  }>,
  type: string
) => {
  const action = users?.find((u) => u.type === type);
  if (!action) return { name: '-', time: '-' };
  const name = action.user
    ? `${action.user.firstName || ''} ${action.user.lastName || ''}`.trim() ||
      '-'
    : '-';
  const time = action.actionAt
    ? new Date(action.actionAt).toLocaleDateString('vi-VN')
    : '-';
  return { name, time };
};

export const typeConfig: Record<
  string,
  { bg: string; text: string; label: string }
> = {
  [CategoryType.BLOG]: {
    bg: 'bg-green-100',
    text: 'text-green-700',
    label: 'Blog',
  },
  [CategoryType.NEWS]: {
    bg: 'bg-yellow-100',
    text: 'text-yellow-700',
    label: 'News',
  },
  [CategoryType.DOCUMENT]: {
    bg: 'bg-blue-400',
    text: 'text-white',
    label: 'Document',
  },
};

export const statusConfig: Record<
  string,
  { bg: string; text: string; label: string }
> = {
  [PostStatus.SHOW]: {
    bg: 'bg-green-100',
    text: 'text-green-700',
    label: 'Show',
  },
  [PostStatus.HIDE]: {
    bg: 'bg-blue-200',
    text: 'text-blue-700',
    label: 'Hide',
  },
  [PostStatus.DRAFE]: {
    bg: 'bg-purple-600',
    text: 'text-white',
    label: 'Draf',
  },
  // Queue statuses
  pending: {
    bg: 'bg-yellow-100',
    text: 'text-yellow-700',
    label: 'Đang chờ',
  },
  approved: {
    bg: 'bg-green-100',
    text: 'text-green-700',
    label: 'Đã duyệt',
  },
  rejected: {
    bg: 'bg-red-100',
    text: 'text-red-700',
    label: 'Đã từ chối',
  },
};

export const getYoutubeId = (url: string): string | null => {
  // More comprehensive regex to handle various YouTube URL formats
  const regExp =
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : null;
};

// Generate YouTube thumbnail URL with fallback
export const getYoutubeThumbnail = (url: string): string | null => {
  const videoId = getYoutubeId(url);
  if (!videoId) return null;

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  return thumbnailUrl;
};

export const feastTypeColors: Record<string, string> = {
  'Lễ trọng': 'bg-red-500',
  'Lễ kính': 'bg-yellow-500',
  'Lễ nhớ': 'bg-blue-500',
  'Lễ nhớ tùy ý': 'bg-gray-500',
  'Lễ nhớ tùy ý*': 'bg-blue-400',
};

// Helper function to get color based on feast name or type
export const getFeastColor = (feast: any): string => {
  // If feast_type exists and has a color, use it
  if (feast.feast_type && feastTypeColors[feast.feast_type]) {
    return feastTypeColors[feast.feast_type];
  }

  // Otherwise, determine color based on feast_name keywords
  const name = feast.feast_name?.toLowerCase() || '';

  if (name.includes('chúa nhật') || name.includes('lễ trọng')) {
    return 'bg-red-500';
  }
  if (name.includes('thánh') && !name.includes('tuần')) {
    return 'bg-yellow-500';
  }
  if (name.includes('mùa chay') || name.includes('mùa vọng')) {
    return 'bg-purple-500';
  }
  if (name.includes('thứ')) {
    return 'bg-blue-400';
  }

  return 'bg-gray-500';
};

// Memoize date range calculation
export const getDateRange = (year: string, month: string) => {
  const dates = [];
  const daysInMonth = new Date(parseInt(year), parseInt(month), 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(parseInt(year), parseInt(month) - 1, day);
    dates.push(date);
  }
  return dates;
};
