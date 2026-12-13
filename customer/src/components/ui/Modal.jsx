import { useEffect, useRef } from 'react';

const sizeClasses = {
  md: 'max-w-md',
  lg: 'max-w-lg',
};

export default function Modal({ isOpen, titleId, size = 'md', onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleClick(event) {
    if (event.target === dialogRef.current) {
      onClose();
    }
  }

  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClick={handleClick}
      onCancel={handleCancel}
      className={`fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl border border-[#f0e2d0] bg-white p-0 text-[#3d2116] shadow-2xl backdrop:bg-[#3d2116]/55 ${sizeClasses[size]}`}
    >
      {children}
    </dialog>
  );
}
