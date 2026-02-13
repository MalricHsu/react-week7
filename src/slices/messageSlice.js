import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  title: "",
  body: "",
  type: "",
  time: "",
  id: null, // 用來觸發 Toast 重新顯示
};
const getFormattedTime = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const date = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  return `${year}/${month}/${date} ${hours}:${minutes}`;
};

export const messageSlice = createSlice({
  name: "message",
  initialState: initialState,
  reducers: {
    pushToast: (state, action) => {
      const { title, body, type } = action.payload;
      state.title = title;
      state.body = body;
      state.type = type;
      state.time = getFormattedTime();
      state.id = Date.now(); // 產生唯一 ID
    },
    // 額外新增：清除訊息
    clearMessage: () => {
      return initialState;
    },
  },
});

export default messageSlice.reducer;
export const { pushToast, clearMessage } = messageSlice.actions;
