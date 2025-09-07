import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch,RootState } from "../app/store"
import { useEffect, useState } from "react"
import { fetchLead } from "../features/leadSlice"
import Sidebar from "../components/Sidebar"
import type { Lead } from "../types"
import { fetchSales } from "../features/salesAgentSlice"
import { NavLink } from "react-router-dom"

const itemsPerPage = 5;

export const LeadPage = () => {
    const dispatch = useDispatch<AppDispatch>()
    const {data:leads,isLoading,error} = useSelector((state:RootState)=>state.lead)
    const {data:sales} = useSelector((state:RootState)=>state.sales)

    useEffect(()=>{
        dispatch(fetchLead())
        dispatch(fetchSales())
    },[dispatch])

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages,setTotalPages] = useState(1)

    const [filterLead, setFilterLead] = useState<Lead[]>([]);
    const [status,setStatus] = useState('')

    const [salesAgent,setAgent] = useState('')

    useEffect(()=>{
        const addingFilter = ()=>{
            let filled:Lead[] = leads
            if(status != ''){
                filled = leads.filter((lead)=>lead.status == status )
            }
            if(salesAgent != ''){
                filled = filled.filter((lead)=>lead.salesAgent?.name == salesAgent)
            }
            setCurrentPage(1)
            setTotalPages(Math.ceil(filled.length / itemsPerPage))
            setFilterLead(filled)
        }
        addingFilter()
    },[status,leads,salesAgent])

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    const handleNextPage = () => {
        setCurrentPage(currentPage + 1);
    };

    const handlePreviousPage = () => {
        setCurrentPage(currentPage - 1);
    };

  return (
    <div className="flex">
        <Sidebar/>
        <div className="flex-1" style={{marginLeft:"220px",padding:"1rem", marginTop:"5rem"}}>
            {isLoading && <p>Loading leads...</p>}
            {error && <p className="text-red-500">{error}</p>}
            <h1>Lead List</h1> 
            <div className="flex" style={{justifyContent:"space-between", width:"200%"}}>
                <div style={{marginBottom:"1rem"}}>
                    <label>Filter By Status:  </label> <br />
                    <select onChange={(e)=>setStatus(e.target.value)} value={status} style={{width:"12rem",padding:"0.5rem",borderRadius:"4px"}}>
                        <option value="">All</option>
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Qualified">Qualified</option>
                        <option value="ProposalSent">Proposal Sent</option>
                        <option value="Closed">Closed</option>
                    </select>
                </div>
                <div>
                    <label>  Filter By Sales Agent:</label> <br />
                    <select onChange={(e)=> setAgent(e.target.value)} style={{width:"12rem",padding:"0.5rem",borderRadius:"4px"}}>
                        <option value="">All</option>
                        { sales.map((agent)=>(
                                <option value={`${agent.name}`}>{agent.name}</option>
                            ))
                        }
                    </select>
                </div>
            </div>
            
            <div className="card-container">
                {filterLead.slice(indexOfFirstItem,indexOfLastItem).map((lead)=>(
                    <div key={lead.id} className="card" style={{width:"42rem"}}>
                        <div className="card-body" style={{display:"flex",justifyContent:"space-between"}}>
                            <div>
                                <p className="title">{lead.name}</p>
                                <p>{lead.status}</p>
                            </div>
                            <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
                                <NavLink className="editIcon" to={`/lead/${lead.id}`}>Details</NavLink> 
                                <NavLink className="editIcon" to={`/edit-lead/${lead.id}`}>Edit</NavLink>
                            </div>
                        </div>
                    </div>
                ))}
               
                <div style={{width:"42rem",display:"flex",justifyContent:"space-between",marginTop:"1rem"}}>
                    <div>
                        <span>Page {currentPage} of {totalPages}</span>
                    </div>
                    <div>
                        <button onClick={handlePreviousPage} disabled={currentPage === 1} className="pageButton">
                            Prev
                        </button> - <button disabled={currentPage === totalPages} onClick={handleNextPage} className="pageButton">
                            Next
                        </button>
                    </div>
                </div>

                <div>
                    <NavLink to='/add-leads'  style={{background:"#1e3a8a",color:"white",padding:"0.5rem",borderRadius:"5px"}}>
                        Add New Lead
                    </NavLink>
                </div>
            </div>
        </div>
    </div>
  )
}
