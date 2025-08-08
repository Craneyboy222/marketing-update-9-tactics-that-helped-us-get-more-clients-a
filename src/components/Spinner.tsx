import React from 'react';

const Spinner: React.FC = () => (
  <div className="flex justify-center items-center">
    <div className="w-16 h-16 border-t-4 border-b-4 border-blue-500 rounded-full animate-spin" aria-label="Loading"></div>
  </div>
);

export default Spinner;
