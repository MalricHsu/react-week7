import { Link, useNavigate } from "react-router";

const NotFoundAdmin404 = () => {
  const navigate = useNavigate();

  return (
    <div
      className="container d-flex flex-column justify-content-center align-items-center text-center"
      style={{ minHeight: "90vh" }}
    >
      <div className="mb-4 text-secondary">
        <i className="bi bi-emoji-dizzy" style={{ fontSize: "6rem" }}></i>
      </div>

      <h1 className="display-1 fw-bold text-dark">404</h1>

      <h2 className="mb-3 fw-bold">找不到這個頁面</h2>

      <p className="text-muted mb-5 fs-5" style={{ maxWidth: "500px" }}>
        抱歉，您正在尋找的頁面可能已被移除、名稱已更改，或者暫時無法使用。
      </p>

      <div className="d-flex gap-3">
        <button
          type="button"
          className="btn btn-outline-dark btn-lg px-4 rounded-pill"
          onClick={() => navigate(-1)}
        >
          <i className="bi bi-arrow-left me-2"></i>
          回上一頁
        </button>

        <Link to="/" className="btn btn-dark btn-lg px-4 rounded-pill">
          回到首頁
        </Link>
      </div>
    </div>
  );
};

export default NotFoundAdmin404;
