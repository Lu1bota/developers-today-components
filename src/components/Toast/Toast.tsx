import React, { useEffect, useState, useCallback } from "react";
import styles from "./Toast.module.css";

export interface ToastProps {
  message: string;
  type?: "success" | "error" | "info" | "warning";
  duration?: number;
  showCloseButton?: boolean;
  onClose?: () => void;
  /**
   * @internal Used only in Storybook documentation
   */
  _docs?: boolean;
}

export default function Toast({
  message,
  type = "info",
  duration = 3000,
  showCloseButton = true,
  onClose,
  _docs = false,
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isHiding, setIsHiding] = useState(false);

  const handleClose = useCallback(() => {
    setIsHiding(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, 300);
  }, [onClose]);

  useEffect(() => {
    let hideTimeout: NodeJS.Timeout;

    if (duration > 0) {
      hideTimeout = setTimeout(handleClose, duration);
    }

    return () => {
      if (hideTimeout) clearTimeout(hideTimeout);
    };
  }, [duration, handleClose]);

  if (!isVisible) return null;

  return (
    <div className={_docs ? styles.toastWrapperDocs : styles.toastWrapper}>
      <div
        className={`${styles.toast} ${styles[type]} ${isHiding ? styles.hiding : ""}`}
      >
        <p className={styles.message}>{message}</p>
        {showCloseButton && (
          <button
            className={styles.closeButton}
            onClick={handleClose}
            aria-label="Close toast"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
