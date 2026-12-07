import { CommunityResponse } from '../../responses/commuinity/data.response';

export interface CommunityTableProps {
  communities: CommunityResponse[];
  isLoading: boolean;
  isError: boolean;
  refreshKey: () => void;
}

export interface CommunityPositionTableProps {
  communityId: string;
}

export interface CreateCommuinityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export interface UpdateCommuinityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  community_id: string;
  initialData?: CommunityResponse | null;
}

export interface CreateMemberDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  community_id: string;
}

export interface PostPositionSelectProps {
  selectedPosition: string;
  handlePositionChange: (value: string) => void;
  community_id: string;
  defaultPosition?: string;
}
