import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { instance } from "../../axios/axios";
import type { AxiosError } from "axios";

interface IWork {
  name: string;
  volume: number;
  date: string;
  initials: string;
  id: number;
}

interface IWorkList {
  data: IWork[] | null;
}

const initialState: IWorkList = {
  data: null,
};

export const postData = createAsyncThunk<
  IWork,
  Omit<IWork, "id">,
  { rejectValue: string }
>("/postData", async (newData, { rejectWithValue }) => {
  try {
    console.log(newData);
    const { data } = await instance.post("/data", {
      ...newData,
      date: new Date(newData.date),
    });
    return data;
  } catch (error) {
    const err = error as AxiosError<{ message: string }>;
    console.log(err.response?.data.message);

    const message = err.response?.data.message || "Произошла ошибка";
    return rejectWithValue(message);
  }
});

export const getData = createAsyncThunk<IWork[], void, { rejectValue: string }>(
  "/getData",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await instance.get<IWork[]>("/data");
      return data;
    } catch (error) {
      console.log(error);
      const err = error as AxiosError<{ message: string }>;
      const message =
        err.response?.data.message || "Не удалось получить данные";
      return rejectWithValue(message);
    }
  },
);

export const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getData.fulfilled, (state, action) => {
      state.data = action.payload || null;
    });
    builder.addCase(postData.fulfilled, (state, action) => {
      state.data?.push(action.payload);
    });
  },
});

export default dataSlice.reducer;
