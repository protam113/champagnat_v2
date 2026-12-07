/**
 * ==========================
 * 📌 @props ContactTableProps
 * ==========================
 */

import { ContactResponse } from '../../responses/contact/data.response';

export interface ContactTableProps {
  contacts: ContactResponse[];
  isLoading: boolean;
  isError: boolean;
  refreshKey: () => void;
}
