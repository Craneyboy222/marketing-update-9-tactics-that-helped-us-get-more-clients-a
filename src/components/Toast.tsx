import React from 'react';
import { CheckCircleIcon } from '@heroicons/react/solid';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed bottom-4 right-4 bg-indigo-100 text-indigo-700 p-3 rounded-lg shadow-md flex items-center" role="status" aria-live="polite">
      <CheckCircleIcon className="h-5 w-5 mr-2" />
      <span>{message}</span>
    </div>
  );
};

export default Toast;
