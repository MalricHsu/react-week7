import { Link, NavLink } from "react-router";
const Nav = () => {
  const routes = [
    { path: "/", name: "首頁" },
    { path: "/product", name: "產品列表" },
    { path: "/cart", name: "購物車" },
    {
      path: "/admin/login",
      name: "前往後台",
    },
  ];
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary py-3">
        <div className="container">
          <Link to="/" className="navbar-brand fs-3">
            Off Mode
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              {routes.map((route) => {
                return (
                  <li className="nav-item" key={route.path}>
                    <NavLink
                      to={route.path}
                      style={({ isActive }) => {
                        return {
                          color: isActive ? "#4f4339" : "",
                          fontWeight: isActive ? "bold" : "",
                        };
                      }}
                      className="nav-link fs-5"
                      aria-current="page"
                    >
                      {route.name}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Nav;
