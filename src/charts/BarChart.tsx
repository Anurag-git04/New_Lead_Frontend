
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

import type { ChartOptions, ChartData } from "chart.js";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../app/store";
import { useEffect, useMemo } from "react";
import { fetchLead } from "../features/leadSlice";

ChartJS.register(Title, Tooltip, Legend, CategoryScale, LinearScale, BarElement);
type LeadStatus = "New" | "Contacted" | "Qualified" | "ProposalSent" | "Closed";


export default function Dashboard() {

  const dispatch = useDispatch<AppDispatch>()
  const {data:leads} = useSelector((state:RootState)=> state.lead)
  
  const leadCounts = useMemo(()=>{
    return leads.reduce((acc,curr)=>{
      const status = curr.status.replace(/\s/g,'') as LeadStatus; 
      acc[status] = (acc[status] || 0) + 1
      return acc
    },{
      New:0,
      Contacted:0,
      Qualified:0,
      ProposalSent:0, 
      Closed:0
    })
  },[leads])

  useEffect(()=>{
    dispatch(fetchLead())
  },[dispatch])

  const chartData: ChartData<"bar"> = {
    labels: ["New", "Contacted", "Qualified", "Proposal Sent", "Closed"],
    datasets: [
      {
        label: "Leads by Status",
        data: [
          leadCounts.New,
          leadCounts.Contacted,
          leadCounts.Qualified,
          leadCounts.ProposalSent,
          leadCounts.Closed,
        ],
        backgroundColor: [
          "rgba(75, 192, 192, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(255, 99, 132, 0.6)",
          "rgba(153, 102, 255, 0.6)",
        ],
        borderWidth: 1,
      },
    ],
  };

  // Define chart options type
  const chartOptions: ChartOptions<"bar"> = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Lead Status Overview",
      },
    },
  };

  return (
    <div style={{ width: "700px", margin: "2rem auto", textAlign: "center" }}>
      <h2>Sales Dashboard</h2>
      <Bar data={chartData} options={chartOptions} /> 
    </div>
  );
}
