import Dashboard from "../charts/BarChart";
import Sidebar from "../components/Sidebar";



export default function Report() {
    

  return (
    <div className="flex">
        <Sidebar/>
        <div className="flex-1" style={{marginLeft:"220px",padding:"1rem", marginTop:"5rem"}}>
            <h1>Report</h1>
            <div style={{marginTop:"1rem", display:"flex", justifyContent:"space-between"}}>
                <Dashboard/>
            </div>
        </div>
    </div>
  )
}
