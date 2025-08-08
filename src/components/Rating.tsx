import React, { useState } from 'react';

interface RatingProps {
  maxRating: number;
  onRating: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, onRating }) => {
  const [selectedRating, setSelectedRating] = useState(0);

  const handleRating = (rating: number) => {
    setSelectedRating(rating);
    onRating(rating);
  };

  return (
    <div className="flex" aria-label="Rating">
      {[...Array(maxRating)].map((_, index) => (
        <button
          key={index}
          onClick={() => handleRating(index + 1)}
          className={`p-2 ${selectedRating > index ? 'text-yellow-500' : 'text-gray-400'}`}
          aria-label={`Rate ${index + 1}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;
