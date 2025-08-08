import React from 'react';
import { TimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  value: moment.Moment | null;
  onChange: (time: moment.Moment | null) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => {
  return (
    <TimePicker
      value={value}
      onChange={onChange}
      className={className}
      aria-label="Time picker"
    />
  );
};

export default CustomTimePicker;
