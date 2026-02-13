// src/App.jsx
import { Outlet } from "react-router-dom";

import ToastMessage from "../components/ToastMessage";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { checkAuthAsync } from "../../slices/authSlice";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(checkAuthAsync());
  }, [dispatch]);

  return (
    <>
      <ToastMessage />
      <Outlet />
    </>
  );
}

export default App;
