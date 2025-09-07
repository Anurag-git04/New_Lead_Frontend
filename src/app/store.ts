import { configureStore } from "@reduxjs/toolkit";
import Leadreducer from "../features/leadSlice";
import Salesreducer from "../features/salesAgentSlice";

export const store = configureStore({
  reducer: {
    lead: Leadreducer,
    sales: Salesreducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
