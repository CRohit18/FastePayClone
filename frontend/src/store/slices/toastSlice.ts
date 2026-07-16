import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ToastVariant = "success" | "error" | "info" | "warning";

export type ToastItem = {
  id: string;
  variant: ToastVariant;
  title?: string;
  message: string;
};

type ToastState = {
  items: ToastItem[];
};

const initialState: ToastState = {
  items: [],
};

type ShowToastPayload = Omit<ToastItem, "id"> & { id?: string };

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast: {
      reducer: (state, action: PayloadAction<ToastItem>) => {
        state.items.push(action.payload);
      },
      prepare: (payload: ShowToastPayload) => ({
        payload: {
          id:
            payload.id ??
            (typeof crypto !== "undefined" && crypto.randomUUID
              ? crypto.randomUUID()
              : `${Date.now()}-${Math.random().toString(36).slice(2)}`),
          variant: payload.variant,
          title: payload.title,
          message: payload.message,
        } satisfies ToastItem,
      }),
    },
    dismissToast: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((toast) => toast.id !== action.payload);
    },
    clearToasts: (state) => {
      state.items = [];
    },
  },
});

export const { showToast, dismissToast, clearToasts } = toastSlice.actions;

export default toastSlice.reducer;
