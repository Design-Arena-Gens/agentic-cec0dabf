import { Bell } from 'lucide-react';

export default function Notification({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-amber-700 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-300 rounded-xl px-3 py-2">
      <Bell className="h-4 w-4"/>
      <span>{message}</span>
    </div>
  );
}
