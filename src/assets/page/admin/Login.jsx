import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { loginAsync } from "../../../slices/authSlice";
import { pushToast } from "../../../slices/messageSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    console.log(data);
    // 透過 unwrap() 可以直接在元件內捕捉 asyncThunk 的結果或錯誤
    try {
      await dispatch(loginAsync(data)).unwrap();
      dispatch(
        pushToast({ title: "系統通知", body: "登入成功", type: "success" }),
      );
      navigate("/admin/index/products");
    } catch (error) {
      dispatch(pushToast({ title: "系統通知", body: error, type: "danger" }));
    }
  };

  return (
    <div className="bg-tea-gradient">
      <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <h1 className="text-dark text-center mb-4">Off Mode Control Center</h1>
        <h2 className="mb-5 text-secondary">System Login</h2>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="d-flex flex-column gap-3 w-75"
          style={{ maxWidth: "400px" }}
        >
          <div className="form-floating mb-3 ">
            <input
              type="email"
              className={`form-control ${errors.username && "is-invalid"}`}
              id="username"
              name="username"
              placeholder="name@example.com"
              {...register("username", {
                required: "請輸入您的電子信箱",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "請符合電子信箱的格式",
                },
              })}
            />
            {errors.username && (
              <div className="invalid-feedback">
                {errors?.username?.message}
              </div>
            )}
            <label htmlFor="username">Email address</label>
          </div>
          <div className="form-floating">
            <input
              type="password"
              className={`form-control ${errors.password && "is-invalid"}`}
              id="password"
              name="password"
              placeholder="Password"
              autoComplete="current-password"
              {...register("password", {
                required: "請輸入您的密碼",
                minLength: {
                  value: 6,
                  message: "密碼不能低於6碼",
                },
                maxLength: {
                  value: 12,
                  message: "密碼不能高於12碼",
                },
              })}
            />
            {errors.password && (
              <div className="invalid-feedback">
                {errors?.password?.message}
              </div>
            )}
            <label htmlFor="password">Password</label>
          </div>
          <button type="submit" className="btn btn-primary">
            Login
          </button>
          <Link to="/" className="btn btn-primary">
            Go to Front
          </Link>
        </form>
        <p className="mt-5 mb-3 text-muted">&copy; 2026~∞ - HexSchool</p>
      </div>
    </div>
  );
};

export default Login;
