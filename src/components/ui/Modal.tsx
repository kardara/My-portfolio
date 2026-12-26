import React, { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  /** Accessible name */
  label: string;
  className?: string;
  children: React.ReactNode;
};

/** Native <dialog>: the browser traps focus, closes on Esc and returns focus on close. */
const Modal: React.FC<Props> = ({ open, onClose, label, className = "", children }) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      dialog.close();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={className}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // a click on the dialog element itself is a click on the backdrop
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {open && children}
    </dialog>
  );
};

export default Modal;
