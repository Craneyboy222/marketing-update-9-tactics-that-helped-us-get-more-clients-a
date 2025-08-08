import React from 'react';

interface MetricProps {
  label: string;
  value: string | number;
  change?: number;
}

const Metric: React.FC<MetricProps> = ({ label, value, change }) => {
  return (
    <div className="flex flex-col justify-center items-center bg-white p-4 rounded shadow">
      <span className="text-lg font-medium text-gray-700">{label}</span>
      <span className="text-2xl font-bold text-gray-900">{value}</span>
      {change && (
        <span
          className={
            change > 0 ? 'text-green-500' : 'text-red-500'
          }
        >
          {change > 0 ? `+${change}%` : `${change}%`}
        </span>
      )}
    </div>
  );
};

export default Metric;
