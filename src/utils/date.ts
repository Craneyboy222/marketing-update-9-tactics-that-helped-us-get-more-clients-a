import { format, parseISO, isValid } from 'date-fns';

export function formatDate(date: Date, formatStr: string): string {
  return format(date, formatStr);
}

export function parseDate(dateString: string): Date {
  const date = parseISO(dateString);
  if (!isValid(date)) {
    throw new Error('Invalid date format');
  }
  return date;
}