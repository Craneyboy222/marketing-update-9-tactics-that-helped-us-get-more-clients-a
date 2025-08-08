import React from 'react';
import { StarIcon } from '@heroicons/react/solid';

interface ReviewProps {
  rating: number;
  maxRating: number;
  reviewText: string;
}

const Review: React.FC<ReviewProps> = ({ rating, maxRating, reviewText }) => {
  const stars = Array.from({ length: maxRating }, (_, index) => (
    <StarIcon
      key={index}
      className={`w-5 h-5 ${index < rating ? 'text-yellow-500' : 'text-gray-300'}`}
      aria-hidden="true"
    />
  ));

  return (
    <div className="flex items-center">
      {stars}
      <p className="ml-2">{reviewText}</p>
    </div>
  );
};

export default Review;
