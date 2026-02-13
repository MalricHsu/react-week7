import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAuth: false,
    isLoading: true,
    error: null,
  },
  reducers: {},
  //處理「外部」或「非同步」動作
  extraReducers: (builder) => {
    builder
      //透過 builder.addCase(動作, 處理邏輯)
      //登入處理
      .addCase(loginAsync.fulfilled, (state) => {
        state.isAuth = true;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isAuth = false;
        state.error = action.payload;
      })
      //驗證檢查
      .addCase(checkAuthAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(checkAuthAsync.fulfilled, (state) => {
        state.isAuth = true;
        state.isLoading = false;
      })
      .addCase(checkAuthAsync.rejected, (state) => {
        state.isAuth = false;
        state.isLoading = false;
      })
      // 登出處理
      .addCase(logoutAsync.fulfilled, (state) => {
        state.isAuth = false;
      });
  },
});

export default authSlice.reducer;

import axios from "axios";
const baseUrl = import.meta.env.VITE_BASE_URL;

// 輔助：統一管理 Axios Header
const setAxiosAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common["Authorization"] = token;
  } else {
    delete axios.defaults.headers.common["Authorization"];
  }
};

// 1. 異步動作：登入
export const loginAsync = createAsyncThunk(
  "auth/loginAsync",
  //第一個參數是執行dispatch要新增的  第二個是 thunkApi
  async (accountData, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${baseUrl}/v2/admin/signin`, accountData);
      const { token, expired } = res.data;
      document.cookie = `Token=${token}; expires=${new Date(expired)}`;
      setAxiosAuthToken(token);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "登入失敗");
    }
  },
);

// 2. 異步動作：檢查驗證
export const checkAuthAsync = createAsyncThunk(
  "auth/checkAuthAsync",
  async (_, { rejectWithValue }) => {
    try {
      const token = document.cookie.replace(
        /(?:(?:^|.*;\s*)Token\s*=\s*([^;]*).*$)|^.*$/,
        "$1",
      );
      if (!token) throw new Error("No token");
      setAxiosAuthToken(token);
      await axios.post(`${baseUrl}/v2/api/user/check`);
      return true;
    } catch (error) {
      console.error(error);
      setAxiosAuthToken(null);
      return rejectWithValue(false);
    }
  },
);

// 3. 異步動作：登出
export const logoutAsync = createAsyncThunk("auth/logout", async () => {
  try {
    await axios.post(`${baseUrl}/v2/logout`);
  } finally {
    //寫過期的時間就會自動登出
    document.cookie = "Token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    setAxiosAuthToken(null);
  }
});
