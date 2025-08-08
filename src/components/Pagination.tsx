import React from 'react';
import { usePagination, DOTS } from '../hooks/usePagination';
import classNames from 'classnames';

interface PaginationProps {
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ totalCount, currentPage, pageSize, onPageChange }) => {
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <ul className="flex items-center list-none">
      <li
        className={classNames('page-item', { disabled: currentPage === 1 })}
        aria-label="Previous page"
      >
        <button onClick={onPrevious} className="page-link">
          &laquo;
        </button>
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <li key={index} className="page-item dots">&#8230;</li>;
        }

        return (
          <li
            key={index}
            className={classNames('page-item', { active: pageNumber === currentPage })}
            aria-label={`Page ${pageNumber}`}
          >
            <button
              onClick={() => onPageChange(pageNumber)}
              className="page-link"
            >
              {pageNumber}
            </button>
          </li>
        );
      })}
      <li
        className={classNames('page-item', { disabled: currentPage === lastPage })}
        aria-label="Next page"
      >
        <button onClick={onNext} className="page-link">
          &raquo;
        </button>
      </li>
    </ul>
  );
};

export default Pagination;
