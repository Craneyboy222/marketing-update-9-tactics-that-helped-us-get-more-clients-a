import React from 'react';

interface TimelineItem {
  date: string;
  content: React.ReactNode;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative">
      <div className="absolute left-1/2 transform -translate-x-1/2 bg-gray-200 w-1 h-full"></div>
      {items.map((item, index) => (
        <div key={index} className="flex mb-8">
          <div className="w-1/2 text-right pr-8">
            <p className="text-gray-500">{item.date}</p>
          </div>
          <div className="w-1/2 pl-8">
            <div className="bg-white p-4 rounded shadow">
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
