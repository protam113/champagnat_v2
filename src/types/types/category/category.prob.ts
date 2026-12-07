import { CategoryResponse } from '../../responses/category/data.response';

export interface CategoryTableProps {
  categories: CategoryResponse[];
  isLoading: boolean;
  isError: boolean;
  refreshKey: () => void;
}
