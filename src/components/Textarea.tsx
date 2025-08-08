import React from 'react';

interface TextareaProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  error?: string;
}

const Textarea: React.FC<TextareaProps> = ({ id, label, value, onChange, placeholder, error }) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 ${error ? 'border-red-500' : ''}`}
        aria-invalid={!!error}
      ></textarea>
      {error && <p className="mt-2 text-sm text-red-600" id={`${id}-error`}>{error}</p>}
    </div>
  );
};

export default Textarea;