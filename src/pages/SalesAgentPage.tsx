import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../app/store"
import { useEffect, useState } from "react"
import { fetchSales } from "../features/salesAgentSlice"
import Sidebar from "../components/Sidebar"
import { NavLink, useNavigate } from "react-router-dom"

const itemsPerPage = 5;

const SalesAgentPage = () => {
    const dispatch = useDispatch<AppDispatch>()
    const {data:sales,isLoading,error} = useSelector((state:RootState)=> state.sales)

    const navigate = useNavigate()

    useEffect(()=>{
        dispatch(fetchSales())
    },[dispatch])

    const [currentPage,setCurrentPage] = useState(1)
    const totalPage = Math.ceil(sales.length/itemsPerPage)

    const indexOfLastItem = currentPage * itemsPerPage
    const indexOfFirstItem = indexOfLastItem - itemsPerPage

    const handleNextPage = () => {
        setCurrentPage(currentPage + 1)
    }

    const handlePreviousPage = () => {
        setCurrentPage(currentPage - 1)
    }

  return (
    <div className="flex">
            <Sidebar/>
            <div className="flex-1" style={{marginLeft:"220px",padding:"1rem", marginTop:"5rem"}}>
                {isLoading && <p>Loading leads...</p>}
                {error && <p className="text-red-500">{error}</p>}
                <h2 style={{marginBottom:"1rem",marginLeft:"2rem"}}>Sales Agent List</h2>
                <div className="card-container">
                    {sales.slice(indexOfFirstItem,indexOfLastItem).map((lead)=>(
                        <div key={lead._id} className="card" onClick={()=>navigate(`/lead-by-agent/${lead._id}`)}  style={{width:"42rem"}}>
                            <div className="card-body" style={{display:"flex",justifyContent:"space-between"}}>
                                <p className="title">{lead.name}</p>
                                <p>{lead.email}</p>
                            </div>
                        </div>
                    ))}
                    <div style={{width:"42rem",display:"flex",justifyContent:"space-between",marginTop:"1rem"}}>
                            <div>
                                <span>Page {currentPage} of {totalPage}</span>
                            </div>
                            <div>
                                <button onClick={handlePreviousPage} disabled={currentPage === 1} className="pageButton">
                                    Prev
                                </button> - <button disabled={currentPage === totalPage} onClick={handleNextPage} className="pageButton">
                                    Next
                                </button>
                            </div>    
                    </div>
                    <div>
                        <NavLink to='/add-agents'  style={{background:"#1e3a8a",color:"white",padding:"0.5rem",borderRadius:"5px"}}>
                            Add Agent
                        </NavLink>
                    </div>
                </div>
            </div>
            
        </div>
  )
}

export default SalesAgentPage