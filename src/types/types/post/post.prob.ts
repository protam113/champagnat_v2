import { PostResponse } from '../../responses/post/data.response';

export interface PostCardProps {
  id: string;
  title: string;
  slug: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  type: string;
  href?: string;
}

export interface PostTableProps {
  posts: PostResponse[];
  isLoading: boolean;
  isError: boolean;
  href?: string;
  refreshKey: () => void;
}
