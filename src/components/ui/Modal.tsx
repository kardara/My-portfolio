import React, { useEffect, useRef } from "react";
import { lockScroll } from "../../lib/scroll";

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
    const unlock = lockScroll();
    return () => {
      dialog.close();
      unlock();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      data-lenis-prevent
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
