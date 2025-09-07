import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "./AddLeads.css";
import {useForm} from "react-hook-form"
import axios from "axios";

interface FormData {
  name: string;
  email: string;
}

export default function AddAgents() {
  const {register,handleSubmit} = useForm<FormData>()
  const navigate = useNavigate()

  const onSubmit = async(data:FormData)=>{
    console.log("data",data)
    const response = await axios.post(`https://lms-backend-bay-eight.vercel.app/agents`,data)
    console.log("response",response)
    navigate("/sales")
  }

  return (
    <div className="container">
      <Sidebar />
      <div className="main-content">
        <h1 className="title">Add Agents</h1>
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
            <label htmlFor="tags">Email: </label>
            <input type="text"
              {...register("email", { required: "Email is required" })}
            placeholder="Enter email" />
          </div>

          <div className="form-actions">
            <button type="submit">Submit</button>
          </div>

        </form>
      </div>
    </div>
  );
}
