import React from 'react';
import { useDispatch } from 'react-redux';
import { sortContent } from '../redux/actions';

interface SortProps {
  options: string[];
}

const Sort: React.FC<SortProps> = ({ options }) => {
  const dispatch = useDispatch();

  const handleSort = (event: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(sortContent(event.target.value));
  };

  return (
    <div aria-label="Sort">
      <select onChange={handleSort} className="border p-2 rounded">
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;
