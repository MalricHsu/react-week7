import { useEffect, useRef } from "react";
import { Toast } from "bootstrap";
import { useSelector } from "react-redux";

const ToastMessage = () => {
  const toastData = useSelector((state) => state.message);
  const toastRef = useRef(null);

  useEffect(() => {
    if (toastData?.id) {
      const toastElement = toastRef.current;
      // 確保元素存在再建立實例
      if (toastElement) {
        const toastInstance = new Toast(toastElement);
        toastInstance.show();
      }
    }
  }, [toastData]);

  // 防呆：如果沒有資料，就不渲染任何東西
  if (!toastData) return null;

  return (
    <>
      <div
        className="toast-container position-fixed top-0 end-0 p-3"
        style={{ zIndex: 3000 }}
      >
        <div
          className="toast"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          ref={toastRef}
        >
          <div
            className={`toast-header ${
              toastData.type === "success" ? "bg-success" : "bg-danger"
            } text-white`}
          >
            <strong className="me-auto">{toastData.title}</strong>
            <small className="text-white">{toastData.time}</small>

            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="toast"
              aria-label="Close"
            ></button>
          </div>
          <div className="toast-body">{toastData.body}</div>
        </div>
      </div>
    </>
  );
};

export default ToastMessage;
