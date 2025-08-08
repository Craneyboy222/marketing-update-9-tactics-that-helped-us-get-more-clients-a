import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav>
      <ul className="flex space-x-4">
        <li><NavLink to="/dashboard" activeClassName="font-bold">Dashboard</NavLink></li>
        <li><NavLink to="/posts" activeClassName="font-bold">Posts</NavLink></li>
        <li><NavLink to="/analytics" activeClassName="font-bold">Analytics</NavLink></li>
        <li><NavLink to="/messages" activeClassName="font-bold">Messages</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;
