import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Agent } from "../types";
import { fetchSalesApi } from "./Apis";


interface AgentState{
    data:Agent[],
    isLoading:boolean,
    error:string|null   
}

const initialState:AgentState = {
    data:[],
    isLoading:false,
    error:null
}

export const fetchSales = createAsyncThunk<Agent[], void>(
  "sales/fetchSales",
  async () => {
    return await fetchSalesApi();
  }
);

const salesSlice = createSlice({
  name: "sales",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchSales.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchSales.fulfilled, (state, action) => {
      state.data = action.payload;
      state.isLoading = false;
    });
    builder.addCase(fetchSales.rejected, (state, action) => {
      state.error = action.error.message ?? "Something went wrong";
      state.isLoading = false;
    });
  },
});

export default salesSlice.reducer;