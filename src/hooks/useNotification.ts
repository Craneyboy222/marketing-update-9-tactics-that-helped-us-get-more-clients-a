import { useState } from 'react';

export const useNotification = () => {
  const [permission, setPermission] = useState(Notification.permission);

  const requestPermission = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then(permission => {
        setPermission(permission);
      });
    }
  };

  const notify = (title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { requestPermission, notify, permission };
};