import { useEffect } from "react";
import { FiAlertCircle, FiCheckCircle, FiInfo, FiX, FiAlertTriangle } from "react-icons/fi";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { dismissToast } from "../../store/slices/toastSlice";

const iconByVariant = {
  success: FiCheckCircle,
  error: FiAlertCircle,
  info: FiInfo,
  warning: FiAlertTriangle,
};

const ToastHost = () => {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector((state) => state.toast.items);

  useEffect(() => {
    if (toasts.length === 0) {
      return;
    }

    const timers = toasts.map((toast) =>
      window.setTimeout(() => {
        dispatch(dismissToast(toast.id));
      }, 4000),
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [dispatch, toasts]);

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => {
        const Icon = iconByVariant[toast.variant];

        return (
          <div
            key={toast.id}
            className={`app-toast app-toast-${toast.variant}`}
            role="status"
          >
            <div className="app-toast-icon">
              <Icon size={18} />
            </div>
            <div className="app-toast-body">
              {toast.title ? (
                <div className="app-toast-title">{toast.title}</div>
              ) : null}
              <div className="app-toast-message">{toast.message}</div>
            </div>
            <button
              type="button"
              className="app-toast-close"
              onClick={() => dispatch(dismissToast(toast.id))}
              aria-label="Dismiss toast"
            >
              <FiX size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastHost;
