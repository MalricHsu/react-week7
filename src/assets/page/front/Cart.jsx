import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { pushToast } from "../../../slices/messageSlice";
import {
  getCartAsync,
  updateCartItemAsync,
  removeCartItemAsync,
  clearCartAsync,
} from "../../../slices/cartSlice";

import { currency } from "../../utils/filter";

const Cart = () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const apiPath = import.meta.env.VITE_API_PATH;

  const dispatch = useDispatch();

  const { cart, isLoading, loadingItem } = useSelector((state) => state.cart);
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ mode: "onChange" });

  // 初始化：取得購物車列表
  useEffect(() => {
    dispatch(getCartAsync());
  }, [dispatch]);

  // 訂單送出邏輯
  const submitForm = async (data) => {
    setIsSubmitLoading(true);
    try {
      const { message, ...user } = data;
      const userInfo = {
        user,
        message,
      };

      await axios.post(`${baseUrl}/v2/api/${apiPath}/order`, {
        data: userInfo,
      });

      dispatch(
        pushToast({
          title: "系統通知",
          body: "訂單送出成功",
          type: "success",
        }),
      );

      reset();
      dispatch(getCartAsync());
    } catch (error) {
      dispatch(
        pushToast({
          title: "送出失敗",
          body: error.response?.data?.message || "訂單建立失敗",
          type: "danger",
        }),
      );
    } finally {
      setIsSubmitLoading(false);
    }
  };

  return (
    <>
      <div className="container mt-5 mb-5">
        <div className="row justify-content-center">
          <div className="col-md-10">
            {cart?.carts?.length === 0 ? (
              // 空購物車狀態
              <div className="text-center py-5 mb-5 bg-light rounded-3">
                <h3 className="text-muted mb-3">您的購物車目前是空的</h3>
                <p className="text-muted mb-4">趕快去選購喜歡的商品吧！</p>
                <Link
                  to="/product"
                  className="btn btn-primary rounded-pill px-4"
                >
                  去逛逛
                </Link>
              </div>
            ) : (
              // 有商品的狀態
              <div className="bg-white shadow-sm p-4 rounded-3 mb-5">
                <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                  <h3 className="fw-bold mb-0">購物車</h3>

                  {/* 清空購物車按鈕 */}
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => dispatch(clearCartAsync())}
                    disabled={isLoading || cart?.carts?.length === 0}
                  >
                    清空購物車
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="table align-middle table-borderless">
                    <thead className="text-muted border-bottom">
                      <tr>
                        <th scope="col" className="py-3 text-center">
                          商品資訊
                        </th>
                        <th
                          scope="col"
                          className="py-3 text-center"
                          style={{ width: "150px" }}
                        >
                          數量
                        </th>
                        <th scope="col" className="py-3 text-center">
                          小計
                        </th>
                        <th
                          scope="col"
                          className="py-3 text-center"
                          style={{ width: "80px" }}
                        ></th>
                      </tr>
                    </thead>

                    <tbody>
                      {cart?.carts?.map((item) => (
                        <tr key={item.id} className="border-bottom">
                          {/* 商品圖片與名稱 */}
                          <td className="py-4 ps-0">
                            <div className="d-flex align-items-center">
                              <img
                                src={item.product.imageUrl}
                                alt={item.product.title}
                                className="rounded-3 me-3 object-fit-cover"
                                style={{ width: "70px", height: "70px" }}
                              />
                              <div>
                                <h6 className="mb-2 fw-bold">
                                  {item.product.title}
                                </h6>
                                <div className="d-flex align-items-center">
                                  <span className="fw-bold">
                                    NT$ {currency(item.product.price)} /{" "}
                                    {item.product.unit}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </td>

                          {/* 數量調整區塊 */}
                          <td className="py-4">
                            <div
                              className="input-group input-group-sm mx-auto"
                              style={{ width: "100px" }}
                            >
                              <button
                                className="btn btn-outline-secondary"
                                type="button"
                                disabled={loadingItem === item.id}
                                onClick={() =>
                                  dispatch(
                                    updateCartItemAsync({
                                      cart_id: item.id,
                                      product_id: item.product_id,
                                      qty: item.qty - 1,
                                    }),
                                  )
                                }
                              >
                                <i className="bi bi-dash"></i>
                              </button>

                              <input
                                type="text"
                                className="form-control text-center bg-white border-secondary"
                                readOnly
                                value={item.qty}
                              />

                              <button
                                className="btn btn-outline-secondary"
                                type="button"
                                disabled={loadingItem === item.id}
                                onClick={() =>
                                  dispatch(
                                    updateCartItemAsync({
                                      cart_id: item.id,
                                      product_id: item.product_id,
                                      qty: item.qty + 1,
                                    }),
                                  )
                                }
                              >
                                <i className="bi bi-plus"></i>
                              </button>
                            </div>
                          </td>

                          {/* 小計 */}
                          <td className="py-4 text-center fw-bold text-primary">
                            NT$ {currency(item.total)}
                          </td>

                          {/* 刪除按鈕 */}
                          <td className="py-4 text-center">
                            <button
                              type="button"
                              className="btn btn-link text-danger p-0"
                              disabled={loadingItem === item.id}
                              onClick={() =>
                                dispatch(
                                  removeCartItemAsync({
                                    product_title: item.product.title,
                                    cart_id: item.id,
                                  }),
                                )
                              }
                            >
                              <i className="bi bi-trash3"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 總金額 */}
                <div className="d-flex justify-content-end align-items-center mt-4 pt-3">
                  <span className="text-muted me-2">總計金額</span>
                  <span className="fs-3 fw-bold text-danger">
                    NT$ {currency(cart.final_total)}
                  </span>
                </div>
              </div>
            )}

            {/* --- 區塊 2：訂單資訊表單 --- */}
            <div className="bg-white shadow-sm p-4 rounded-3">
              <h4 className="fw-bold mb-4 border-bottom pb-3">填寫訂單資訊</h4>

              <form onSubmit={handleSubmit(submitForm)}>
                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email <span className="text-danger">*</span>
                  </label>
                  <input
                    type="email"
                    className={`form-control ${errors.email && "is-invalid"}`}
                    id="email"
                    placeholder="請輸入 Email"
                    {...register("email", {
                      required: "請輸入您的電子信箱",
                      pattern: {
                        value:
                          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: "請符合電子信箱的格式",
                      },
                    })}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">
                      {errors?.email?.message}
                    </div>
                  )}
                </div>

                {/* 姓名 */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    收件人姓名 <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.name && "is-invalid"}`}
                    id="name"
                    placeholder="請輸入姓名"
                    {...register("name", {
                      required: "請輸入您的姓名",
                      minLength: {
                        value: 2,
                        message: "姓名不能低於2個字",
                      },
                      maxLength: {
                        value: 15,
                        message: "姓名不能高於15個字",
                      },
                    })}
                  />
                  {errors.name && (
                    <div className="invalid-feedback">
                      {errors?.name?.message}
                    </div>
                  )}
                </div>

                {/* 電話 */}
                <div className="mb-3">
                  <label htmlFor="tel" className="form-label">
                    收件人電話 <span className="text-danger">*</span>
                  </label>
                  <input
                    type="tel"
                    className={`form-control ${errors.tel && "is-invalid"}`}
                    id="tel"
                    placeholder="請輸入電話"
                    {...register("tel", {
                      required: "請輸入您的電話",
                      pattern: {
                        value: /^(0[2-8]\d{7}|09\d{8})$/,
                        message: "請符合電話的格式",
                      },
                    })}
                  />
                  {errors.tel && (
                    <div className="invalid-feedback">
                      {errors?.tel?.message}
                    </div>
                  )}
                </div>

                {/* 地址 */}
                <div className="mb-3">
                  <label htmlFor="address" className="form-label">
                    收件人地址 <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.address && "is-invalid"}`}
                    id="address"
                    placeholder="請輸入地址"
                    {...register("address", {
                      required: "請輸入您的地址",
                    })}
                  />
                  {errors.address && (
                    <div className="invalid-feedback">
                      {errors?.address?.message}
                    </div>
                  )}
                </div>

                {/* 留言 */}
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    留言
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    rows="5"
                    placeholder="有什麼想告訴我們的嗎？"
                    {...register("message")}
                  ></textarea>
                </div>

                {/* 送出按鈕 */}
                <div className="d-flex justify-content-end mt-4 align-items-center">
                  <p className="mb-0 me-3 text-muted">
                    確認資訊無誤後，請點擊送出
                  </p>
                  <button
                    type="submit"
                    className="btn btn-dark btn-lg px-5 rounded-pill"
                    disabled={cart?.carts?.length === 0 || isSubmitLoading}
                  >
                    送出訂單
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* 全螢幕 Loading 遮罩 (用於剛進入頁面或清空購物車時) */}
      {isLoading && (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(255,255,255,0.5)",
            zIndex: 9999,
          }}
        >
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
