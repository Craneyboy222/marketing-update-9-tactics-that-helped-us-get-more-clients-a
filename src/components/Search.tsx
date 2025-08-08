import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { searchContent } from '../redux/actions';

const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();

  const handleSearch = () => {
    dispatch(searchContent(query));
  };

  return (
    <div className="flex items-center" aria-label="Search">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border rounded p-2"
        placeholder="Search..."
      />
      <button onClick={handleSearch} className="bg-blue-500 text-white p-2 ml-2 rounded">
        Search
      </button>
    </div>
  );
};

export default Search;
