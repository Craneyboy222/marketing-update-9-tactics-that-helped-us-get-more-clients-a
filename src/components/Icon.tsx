import React from 'react';
import { IconType } from 'react-icons';

interface IconProps {
  Icon: IconType;
  label: string;
}

const Icon: React.FC<IconProps> = ({ Icon, label }) => (
  <span role="img" aria-label={label} className="inline-flex items-center">
    <Icon className="w-5 h-5" />
  </span>
);

export default Icon;
