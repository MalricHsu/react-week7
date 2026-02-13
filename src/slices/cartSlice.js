import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { pushToast } from "./messageSlice";

const baseUrl = import.meta.env.VITE_BASE_URL;
const apiPath = import.meta.env.VITE_API_PATH;

// 1. 取得購物車列表 (全螢幕 Loading)
export const getCartAsync = createAsyncThunk(
  "cart/getCart",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${baseUrl}/v2/api/${apiPath}/cart`);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "取得購物車失敗");
    }
  },
);

// 2. 加入購物車
export const addToCartAsync = createAsyncThunk(
  "cart/addToCart",
  async ({ product_title, product_id, qty }, { dispatch, rejectWithValue }) => {
    try {
      const data = { data: { product_id, qty: Number(qty) } };
      await axios.post(`${baseUrl}/v2/api/${apiPath}/cart`, data);

      // 加入成功
      dispatch(getCartAsync()); // 重新取得購物車
      dispatch(
        pushToast({
          title: "加入成功",
          body: `${product_title} 已加入購物車`,
          type: "success",
        }),
      );
      return;
    } catch (error) {
      dispatch(
        pushToast({
          title: "加入失敗",
          body: error.response?.data?.message,
          type: "danger",
        }),
      );
      return rejectWithValue(error.response?.data?.message);
    }
  },
);

// 3. 修改購物車數量 (局部 Button Loading)
export const updateCartItemAsync = createAsyncThunk(
  "cart/updateCartItem",
  async ({ cart_id, product_id, qty }, { dispatch, rejectWithValue }) => {
    try {
      const data = { data: { product_id, qty: Number(qty) } };
      await axios.put(`${baseUrl}/v2/api/${apiPath}/cart/${cart_id}`, data);

      dispatch(getCartAsync());
      dispatch(
        pushToast({ title: "更新成功", body: "數量已更新", type: "success" }),
      );
    } catch (error) {
      dispatch(
        pushToast({
          title: "更新失敗",
          body: error.response?.data?.message,
          type: "danger",
        }),
      );
      return rejectWithValue(error);
    }
  },
);

// 4. 刪除單一項目 (局部 Button Loading)
export const removeCartItemAsync = createAsyncThunk(
  "cart/removeCartItem",
  async ({ product_title, cart_id }, { dispatch, rejectWithValue }) => {
    try {
      await axios.delete(`${baseUrl}/v2/api/${apiPath}/cart/${cart_id}`);

      dispatch(getCartAsync());
      dispatch(
        pushToast({
          title: "刪除成功",
          body: `${product_title} 已刪除`,
          type: "success",
        }),
      );
    } catch (error) {
      dispatch(
        pushToast({
          title: "刪除失敗",
          body: error.response?.data?.message,
          type: "danger",
        }),
      );
      return rejectWithValue(error);
    }
  },
);

// 5. 清空購物車
export const clearCartAsync = createAsyncThunk(
  "cart/clearCart",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      await axios.delete(`${baseUrl}/v2/api/${apiPath}/carts`);

      dispatch(getCartAsync());
      dispatch(
        pushToast({ title: "清空成功", body: "購物車已清空", type: "success" }),
      );
    } catch (error) {
      dispatch(
        pushToast({
          title: "清空失敗",
          body: error.response?.data?.message,
          type: "danger",
        }),
      );
      return rejectWithValue(error);
    }
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cart: {
      carts: [],
      total: 0,
      final_total: 0,
    },
    isLoading: false, // 用於全螢幕遮罩 (Get, Clear)
    loadingItem: "", // 用於局部按鈕 (Add, Update, Remove) 存的是 ID 字串
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // 取得列表
      .addCase(getCartAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCartAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cart = action.payload;
      })
      .addCase(getCartAsync.rejected, (state) => {
        state.isLoading = false;
      })
      // 加入購物車
      .addCase(addToCartAsync.pending, (state, action) => {
        // action.meta.arg 可以抓到 dispatch 時傳進來的參數 { product_id, qty }
        state.loadingItem = action.meta.arg.product_id;
      })
      .addCase(addToCartAsync.fulfilled, (state) => {
        state.loadingItem = ""; // 清空 ID
      })
      .addCase(addToCartAsync.rejected, (state) => {
        state.loadingItem = "";
      })

      //更新項目
      .addCase(updateCartItemAsync.pending, (state, action) => {
        // 抓取 cart_id (對應購物車列表的按鈕)
        state.loadingItem = action.meta.arg.cart_id;
      })
      .addCase(updateCartItemAsync.fulfilled, (state) => {
        state.loadingItem = "";
        state.isLoading = false;
      })
      .addCase(updateCartItemAsync.rejected, (state) => {
        state.loadingItem = "";
        state.isLoading = false;
      })

      // 刪除項目
      .addCase(removeCartItemAsync.pending, (state, action) => {
        // 參數本身就是 cart_id
        state.loadingItem = action.meta.arg;
      })
      .addCase(removeCartItemAsync.fulfilled, (state) => {
        state.loadingItem = "";
        state.isLoading = false;
      })
      .addCase(removeCartItemAsync.rejected, (state) => {
        state.loadingItem = "";
        state.isLoading = false;
      })

      // 清空購物車
      .addCase(clearCartAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(clearCartAsync.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(clearCartAsync.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export default cartSlice.reducer;
