import React from 'react';
import { ExclamationCircleIcon } from '@heroicons/react/solid';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertColors = {
    success: 'bg-green-100 text-green-700',
    error: 'bg-red-100 text-red-700',
    warning: 'bg-yellow-100 text-yellow-700',
    info: 'bg-blue-100 text-blue-700',
  };

  return (
    <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-md ${alertColors[type]}`} role="alert" aria-live="assertive">
      <div className="flex">
        <ExclamationCircleIcon className="h-5 w-5 mr-2" />
        <span>{message}</span>
        <button className="ml-auto" onClick={onClose} aria-label="Close Alert">X</button>
      </div>
    </div>
  );
};

export default Alert;
