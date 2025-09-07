import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../app/store";
import { useEffect, useState } from "react";
import { fetchLead } from "../features/leadSlice";
import type { Lead } from "../types";


export default function LeadByAgent() {
    const {id} = useParams()
    const dispatch = useDispatch<AppDispatch>()
    const {data:leads} = useSelector((state:RootState)=>state.lead)
    const [agent,setAgent] = useState<Lead[]>([])   

    useEffect(()=>{
        dispatch(fetchLead())
    },[dispatch])

    useEffect(()=>{
        const fetchData = ()=>{
            const filteredLeads = leads.filter((lead)=>lead.salesAgent?.id == id)
            setAgent(filteredLeads)
        }
        fetchData()
    },[leads,dispatch,id])

  return (
        <div className="flex">
            <Sidebar/>
            <div className="flex-1" style={{marginLeft:"220px",padding:"1rem", marginTop:"5rem"}}>
                <h2 style={{marginBottom:"1rem",marginLeft:"2rem"}}>Lead List By {agent[0]?.salesAgent?.name} : </h2>
                <div className="card-container">
                            {
                                agent.map((a)=>(
                                    <div key={a.id} className="card" style={{width:"42rem"}}>
                                        <div className="card-body" style={{display:"flex",justifyContent:"space-between"}}>
                                            <p className="title">{a.name}</p>
                                            <p>{a.status}</p>
                                        </div>
                                    </div>
                                ))
                            }
                </div>
            </div> 
        </div>
  )
}
