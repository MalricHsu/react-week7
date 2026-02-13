import { useSelector } from "react-redux";
import { Outlet, useLocation, Navigate } from "react-router-dom";

const ProtectedRoute = () => {
  const { isAuth, isLoading } = useSelector((state) => state.auth);
  const location = useLocation();

  // 如果還在檢查 token，顯示 Loading 畫面
  if (isLoading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh", backgroundColor: "#f8f9fa" }}
      >
        <div
          className="spinner-border"
          style={{ color: "#bda28b" }}
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // 3. 檢查完畢，如果沒登入 (!isAuth)，回登入頁
  if (!isAuth) {
    return (
      <Navigate to="/admin/login" replace={true} state={{ from: location }} />
    );
  }

  // 4. 通過驗證，前往後台子頁面
  return <Outlet />;
};

export default ProtectedRoute;
