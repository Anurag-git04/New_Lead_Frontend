import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Lead } from "../types"; 
import { fetchLeadApi } from "./Apis";

interface LeadState {
  data: Lead[];
  isLoading: boolean;
  error: string | null;
}

const initialState: LeadState = {
  data: [],
  isLoading: false,
  error: null,
};

export const fetchLead = createAsyncThunk<Lead[], void>(
  "lead/fetchLead",
  async () => {
    return await fetchLeadApi();
  }
);

const leadSlice = createSlice({
  name: "lead",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchLead.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchLead.fulfilled, (state, action) => {
      state.data = action.payload;
      state.isLoading = false;
    });
    builder.addCase(fetchLead.rejected, (state, action) => {
      state.error = action.error.message ?? "Something went wrong";
      state.isLoading = false;
    });
  },
});

export default leadSlice.reducer;
