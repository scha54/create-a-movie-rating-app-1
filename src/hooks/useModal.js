import { useRef, useEffect } from "react";

/**
 * Custom hook to handle modal Escape key and click-outside behaviors.
 * @param {Function} onClose - Callback invoked when the modal is closed.
 * @returns {React.RefObject} The ref to attach to the modal content container.
 */
export function useModal(onClose) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };

    // Listen to click on document for click outside, and keydown on window for escape
    document.addEventListener("click", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("click", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return modalRef;
}
