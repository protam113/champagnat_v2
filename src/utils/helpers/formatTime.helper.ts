import {
  differenceInHours,
  differenceInMinutes,
  format,
  isValid,
  parseISO,
} from 'date-fns';

export function formatSmartDate(dateInput: string | Date): string {
  try {
    // Handle null or undefined
    if (!dateInput) {
      return 'Chưa có ngày';
    }

    // Parse ISO string if it's a string, otherwise use the Date object
    let date: Date;

    if (typeof dateInput === 'string') {
      // Try parseISO first for ISO 8601 strings
      date = parseISO(dateInput);

      // If parseISO fails, try new Date()
      if (!isValid(date)) {
        date = new Date(dateInput);
      }
    } else {
      date = dateInput;
    }

    // Check if date is valid
    if (!isValid(date)) {
      return 'Ngày không hợp lệ';
    }

    const now = new Date();
    const minutesAgo = differenceInMinutes(now, date);
    const hoursAgo = differenceInHours(now, date);

    if (minutesAgo < 1) {
      return 'Vừa xong';
    } else if (minutesAgo < 60) {
      return `${minutesAgo} phút trước`;
    } else if (hoursAgo < 24) {
      return `${hoursAgo} giờ trước`;
    } else {
      return format(date, 'dd/MM/yyyy');
    }
  } catch (error) {
    return 'Lỗi định dạng ngày';
  }
}
