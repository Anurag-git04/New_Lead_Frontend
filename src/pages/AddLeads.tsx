import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../components/Sidebar";
import "./AddLeads.css"; 
import type { AppDispatch, RootState } from "../app/store";
import { useEffect } from "react";
import { fetchSales } from "../features/salesAgentSlice";
import {useForm} from "react-hook-form";
import type { Lead } from "../types";
import axios from "axios";
import { useNavigate } from "react-router-dom";



export default function AddLeads() {
    const dispatch = useDispatch<AppDispatch>()
    const {data:sales} = useSelector((state:RootState)=> state.sales)

    const {register, handleSubmit} = useForm<Lead>()

    const navigate = useNavigate()

  useEffect(()=>{
    dispatch(fetchSales())
  },[dispatch])

  const onSubmit = async(data:Lead)=>{
    console.log("data",data)
    const response = await axios.post(`https://lms-backend-bay-eight.vercel.app/leads`,data)
    console.log("response",response)
    navigate("/leads")
  }

  return (
    <div className="container">
      <Sidebar />
      <div className="main-content">
        <h1 className="title">Add Leads</h1>
        <form className="lead-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="name">Name: </label>
            <input 
             type="text" 
             id="name"
             {...register("name", { required: "Name is required" })}
             placeholder="Enter name" />
          </div>

          <div className="form-group">
            <label htmlFor="source">Source</label>
            <select 
              id="source"
              {...register("source",{required:"Source is required"})}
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
              {...register("salesAgent",{required:"Sales Agent is required"})}
            >
              {
                sales.map((agent)=>(
                  <option value={`${agent._id}`}>{agent.name}</option>
                ))
              }
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select 
              id="status"
              {...register("status",{required:"Status is required"})}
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
              {...register("tags",{
                setValueAs:(value:string)=>value.split(',').map((tag:string)=>tag.trim()),
              })}
              placeholder="Enter tags" />
          </div>

          <div className="form-group">
            <label htmlFor="timeToClose">Time to close (days)</label>
            <input
              type="number"
              id="timeToClose"
              placeholder="Enter time"
              {...register("timeToClose",{
                required:"Time to close is required",
                valueAsNumber: true,
              })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
             id="priority"
             {...register("priority",{required:"Priority is required"})}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}
