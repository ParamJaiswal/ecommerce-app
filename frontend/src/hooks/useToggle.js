import { useState, useCallback } from 'react';

/**
 * Custom hook for managing boolean toggle state
 * Provides toggle, set to true, and set to false functions
 * 
 * @param {boolean} initialValue - Initial state (default: false)
 * @returns {Array} - [value, toggle, setTrue, setFalse]
 * 
 * @example
 * const [isOpen, toggle, open, close] = useToggle(false);
 * 
 * return (
 *   <div>
 *     <button onClick={toggle}>Toggle</button>
 *     <button onClick={open}>Open</button>
 *     <button onClick={close}>Close</button>
 *     {isOpen && <Modal />}
 *   </div>
 * );
 */
const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

  // Toggle function
  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  // Set to true
  const setTrue = useCallback(() => {
    setValue(true);
  }, []);

  // Set to false
  const setFalse = useCallback(() => {
    setValue(false);
  }, []);

  return [value, toggle, setTrue, setFalse];
};

export default useToggle;