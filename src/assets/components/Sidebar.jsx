import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logoutAsync } from "../../slices/authSlice";
import { pushToast } from "../../slices/messageSlice";
const Sidebar = () => {
  const routes = [{ path: "/admin/index/products", name: "產品管理列表" }];
  const dispatch = useDispatch();
  const navigate = useNavigate();

  //點擊登出
  const onLogout = async (e) => {
    e.preventDefault();
    try {
      await dispatch(logoutAsync()).unwrap();
      dispatch(
        pushToast({
          title: "系統通知",
          body: "已成功登出",
          type: "success",
        }),
      );
      navigate("/admin/login");
    } catch (error) {
      dispatch(
        pushToast({
          title: "登出失敗",
          body: error?.response?.message || "操作發生錯誤，請稍後再試",
          type: "danger",
        }),
      );
    }
  };
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark w-100"
      style={{ minHeight: "100vh" }}
    >
      <h4 className="text-center">
        <Link
          to="/admin/index"
          className="fs-4 text-white text-decoration-none fw-bold"
        >
          後台管理系統
        </Link>
      </h4>

      <hr />

      <ul className="nav nav-pills flex-column mb-auto">
        {routes.map((route) => {
          return (
            <li className="nav-item mb-2" key={route.path}>
              <NavLink
                to={route.path}
                className={({ isActive }) =>
                  `nav-link text-white ${isActive ? "active" : ""}`
                }
              >
                <i className="bi bi-box-seam me-2"></i>
                {route.name}
              </NavLink>
            </li>
          );
        })}
      </ul>

      <hr />

      <div className="dropdown">
        <ul className="nav nav-pills flex-column">
          {/* 回到前台按鈕 */}
          <li className="nav-item mb-2">
            <NavLink
              to="/"
              className="nav-link text-white opacity-75 hover-opacity-100"
            >
              <i className="bi bi-house-door me-2"></i>
              回到前台首頁
            </NavLink>
          </li>

          {/* 登出按鈕 */}
          <li className="nav-item">
            <button
              className="nav-link text-danger w-100 text-start"
              onClick={onLogout}
            >
              <i className="bi bi-box-arrow-right me-2"></i>
              登出
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
