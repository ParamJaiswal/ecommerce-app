import { useEffect, useRef } from 'react';

/**
 * Custom hook to detect clicks outside of a specified element
 * Useful for closing dropdowns, modals, etc.
 * 
 * @param {Function} callback - Function to call when clicked outside
 * @returns {Object} - Ref to attach to the element
 * 
 * @example
 * const [isOpen, setIsOpen] = useState(false);
 * const dropdownRef = useClickOutside(() => setIsOpen(false));
 * 
 * return (
 *   <div ref={dropdownRef}>
 *     <button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
 *     {isOpen && <div>Dropdown content</div>}
 *   </div>
 * );
 */
const useClickOutside = (callback) => {
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if the click is outside the referenced element
      if (ref.current && !ref.current.contains(event.target)) {
        callback();
      }
    };

    // Bind the event listener
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    // Cleanup
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [callback]);

  return ref;
};

export default useClickOutside;