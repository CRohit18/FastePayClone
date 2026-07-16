import type { ReactNode } from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: "sm" | "lg" | "xl";
};

const Modal = ({ isOpen, onClose, title, children, size = "lg" }: ModalProps) => {
  if (!isOpen) {
    return null;
  }

  const modalSize = {
    sm: "modal-sm",
    lg: "modal-lg",
    xl: "modal-xl",
  }[size];

  return (
    <div
      className="modal fade show d-block"
      role="dialog"
      aria-modal="true"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
      onClick={onClose}
    >
      <div
        className={`modal-dialog modal-dialog-centered ${modalSize}`}
        role="document"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            />
          </div>
          <div className="modal-body">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
