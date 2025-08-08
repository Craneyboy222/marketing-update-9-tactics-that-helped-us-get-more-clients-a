import React from 'react';
import { Link } from 'react-router-dom';

interface MenuProps {
  items: { label: string; path: string }[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav>
      <ul className="flex space-x-4">
        {items.map((item, index) => (
          <li key={index}>
            <Link
              to={item.path}
              className="text-gray-700 hover:text-gray-900"
              aria-label={`Navigate to ${item.label}`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
