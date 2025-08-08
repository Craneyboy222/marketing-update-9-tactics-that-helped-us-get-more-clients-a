import React from 'react';
import { BellIcon } from '@heroicons/react/solid';

interface NotificationProps {
  notifications: Array<{ id: number; message: string; isRead: boolean }>;
  onMarkAsRead: (id: number) => void;
}

const Notification: React.FC<NotificationProps> = ({ notifications, onMarkAsRead }) => (
  <div className="relative">
    <button aria-label="View Notifications">
      <BellIcon className="w-6 h-6" />
    </button>
    <div className="absolute right-0 mt-2 w-64 bg-white rounded-md shadow-lg z-20">
      <ul className="divide-y divide-gray-200">
        {notifications.map((notification) => (
          <li key={notification.id} className="px-4 py-2">
            <span className={notification.isRead ? 'text-gray-500' : 'text-black'}>
              {notification.message}
            </span>
            {!notification.isRead && (
              <button onClick={() => onMarkAsRead(notification.id)} className="ml-2 text-sm text-blue-500">
                Mark as read
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default Notification;
