import { configureStore } from "@reduxjs/toolkit";
import dataReducer from "./slices/dataSlice";
import modalReducer from "./slices/modalSLice";
export const store = configureStore({
  reducer: { data: dataReducer, modal: modalReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
