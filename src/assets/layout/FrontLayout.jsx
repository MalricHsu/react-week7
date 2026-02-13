import { Outlet } from "react-router";
import Nav from "../components/Nav";

const FrontLayout = () => {
  return (
    <>
      <Nav />
      <Outlet />
    </>
  );
};

export default FrontLayout;
