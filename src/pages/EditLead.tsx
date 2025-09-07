import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../components/Sidebar";
import "./AddLeads.css"; 
import type { AppDispatch, RootState } from "../app/store";
import { useEffect} from "react";
import { fetchSales } from "../features/salesAgentSlice";
import { useForm } from "react-hook-form";
import type { Lead } from "../types";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditLeads() {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const { data: sales } = useSelector((state: RootState) => state.sales);

  const { register, handleSubmit, reset } = useForm<Lead>();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchApi = async () => {
      const response = await fetch(`https://lms-backend-bay-eight.vercel.app/leads/${id}`);
      const result = await response.json();
      // 👇 load fetched data into react-hook-form
      reset(result.data);
    };
    fetchApi();
  }, [id, reset]);

  useEffect(() => {
    dispatch(fetchSales());
  }, [dispatch]);

  const onSubmit = async (formData: Lead) => {
    console.log("data", formData);
    const response = await axios.put(`http://localhost:3000/leads/${id}`, formData);
    console.log("response", response);
    navigate("/leads");
  };

  return (
    <div className="container">
      <Sidebar />
      <div className="main-content">
        <h1 className="title">Edit Lead</h1>
        <form className="lead-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="name">Name: </label>
            <input
              type="text"
              id="name"
              {...register("name", { required: "Name is required" })}
              placeholder="Enter name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="source">Source</label>
            <select
              id="source"
              {...register("source", { required: "Source is required" })}
            >
              <option value="Website">Website</option>
              <option value="Referral">Referral</option>
              <option value="Cold Call">Cold Call</option>
              <option value="Advertisement">Advertisement</option>
              <option value="Email">Email</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="salesAgent">Sales Agent</label>
            <select
              id="salesAgent"
              {...register("salesAgent", { required: "Sales Agent is required" })}
            >
              {sales.map((agent) => (
                <option key={agent._id} value={agent._id}>
                  {agent.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              {...register("status", { required: "Status is required" })}
            >
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Proposal Sent">Proposal Sent</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags</label>
            <input
              type="text"
              id="tags"
              {...register("tags", {
                setValueAs: (value: string | string[]) => {
                    if (Array.isArray(value)) return value; 
                    if (typeof value === "string") {
                    return value
                        .split(",")
                        .map((tag) => tag.trim())
                        .filter((tag) => tag.length > 0);
                    }
                    return [];
                },
              })}
              placeholder="Enter tags"
            />
          </div>

          <div className="form-group">
            <label htmlFor="timeToClose">Time to close (days)</label>
            <input
              type="number"
              id="timeToClose"
              {...register("timeToClose", {
                required: "Time to close is required",
                valueAsNumber: true,
              })}
              placeholder="Enter time"
            />
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              {...register("priority", { required: "Priority is required" })}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit">Update</button>
          </div>
        </form>
      </div>
    </div>
  );
}
