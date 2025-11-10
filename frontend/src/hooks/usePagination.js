import { useState, useMemo } from 'react';

/**
 * Custom hook for managing pagination state and logic
 * 
 * @param {Array} data - Array of items to paginate
 * @param {number} itemsPerPage - Number of items per page (default: 10)
 * @returns {Object} - Pagination state and functions
 * 
 * @example
 * const { 
 *   currentPage, 
 *   totalPages, 
 *   currentData, 
 *   goToPage, 
 *   nextPage, 
 *   prevPage 
 * } = usePagination(products, 12);
 */
const usePagination = (data = [], itemsPerPage = 10) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate total pages
  const totalPages = useMemo(() => {
    return Math.ceil(data.length / itemsPerPage);
  }, [data.length, itemsPerPage]);

  // Get current page data
  const currentData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [data, currentPage, itemsPerPage]);

  // Go to specific page
  const goToPage = (page) => {
    const pageNumber = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(pageNumber);
  };

  // Go to next page
  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  // Go to previous page
  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  // Go to first page
  const firstPage = () => {
    setCurrentPage(1);
  };

  // Go to last page
  const lastPage = () => {
    setCurrentPage(totalPages);
  };

  // Check if on first page
  const isFirstPage = currentPage === 1;

  // Check if on last page
  const isLastPage = currentPage === totalPages;

  // Get page numbers for pagination controls
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      // Show all pages if total is less than max
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show limited pages with ellipsis
      const leftSiblingIndex = Math.max(currentPage - 1, 1);
      const rightSiblingIndex = Math.min(currentPage + 1, totalPages);
      
      const showLeftDots = leftSiblingIndex > 2;
      const showRightDots = rightSiblingIndex < totalPages - 1;
      
      if (!showLeftDots && showRightDots) {
        const leftRange = [1, 2, 3];
        pages.push(...leftRange, '...', totalPages);
      } else if (showLeftDots && !showRightDots) {
        const rightRange = [totalPages - 2, totalPages - 1, totalPages];
        pages.push(1, '...', ...rightRange);
      } else {
        const middleRange = [leftSiblingIndex, currentPage, rightSiblingIndex];
        pages.push(1, '...', ...middleRange, '...', totalPages);
      }
    }
    
    return pages;
  };

  // Calculate range info
  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, data.length);

  return {
    currentPage,
    totalPages,
    currentData,
    goToPage,
    nextPage,
    prevPage,
    firstPage,
    lastPage,
    isFirstPage,
    isLastPage,
    getPageNumbers,
    startIndex,
    endIndex,
    totalItems: data.length,
    itemsPerPage
  };
};

export default usePagination;