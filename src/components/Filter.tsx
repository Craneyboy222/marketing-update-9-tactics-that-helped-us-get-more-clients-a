import React from 'react';
import { useDispatch } from 'react-redux';
import { applyFilter } from '../redux/actions';

interface FilterProps {
  options: string[];
}

const Filter: React.FC<FilterProps> = ({ options }) => {
  const dispatch = useDispatch();

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(applyFilter(event.target.value));
  };

  return (
    <div aria-label="Filter">
      <select onChange={handleChange} className="border p-2 rounded">
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;
