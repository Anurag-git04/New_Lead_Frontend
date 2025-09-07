import axios from "axios";
import type { Agent, Lead } from "../types";

export const fetchLeadApi = async (): Promise<Lead[]> => {
  try {
    const response = await axios.get<Lead[]>("https://lms-backend-bay-eight.vercel.app/leads");
    console.log(response.data);
    return response.data;  
  } catch (error) {
    console.error("Error fetching leads:", error);
    return [];  
  }
};

export const fetchSalesApi = async (): Promise<Agent[]> => {
  try {
    const response = await axios.get<Agent[]>("https://lms-backend-bay-eight.vercel.app/agents");
    console.log("response Sales",response.data);
    return response.data;  
  } catch (error) {
    console.error("Error fetching leads:", error);
    return [];  
  }
};