import { ScheduleResponse } from '../../responses/event/data.response';

export interface FeastDetailCardProps {
  date: Date;
  feasts: ScheduleResponse[];
  onClose: () => void;
  onDelete?: (feastId: string) => void;
}

export interface CreateScheduleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedDate?: Date;
}
