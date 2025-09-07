import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../components/Sidebar";
import { fetchLead } from "../features/leadSlice";
import type { AppDispatch, RootState } from "../app/store";
import './Home.css'
// import HomeImage from "../assets/Home.jpeg"

type LeadStatus = "New" | "Contacted" | "Qualified" | "ProposalSent" | "Closed";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();

  const { data: leads, isLoading, error } = useSelector(
    (state: RootState) => state.lead
  );

  useEffect(() => {
    dispatch(fetchLead());
  }, [dispatch]);


  const leadCounts = useMemo(() => {
      return leads.reduce(
        (acc, curr) => {
          const status = curr.status.replace(/\s/g, '') as LeadStatus; 
          acc[status] = (acc[status] || 0) + 1;
          return acc;
        },
        {
          New: 0,
          Contacted: 0,
          Qualified: 0,
          ProposalSent: 0,
          Closed: 0,
          Total: leads.length,
        }
      );
    }, [leads]);


  return (
    <div className="flex">
      {/* Sidebar fixed */}
      <Sidebar />

      {/* Main content shifted */}
      <div className="flex-1" style={{ marginLeft: "220px", padding: "1rem",marginTop:"3rem" }}>
        <div className="p-6 mt-16"> 
          {/* mt-16 ensures content doesn’t hide behind fixed Header */}
          <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

          {isLoading && <p>Loading leads...</p>}
          {error && <p className="text-red-500">{error}</p>}

          {!isLoading && !error && (
            <div className="flex">
              <div className="card-container">
                {
                  leads.slice(0,4).map((lead)=>(
                    <div key={lead.id} className="card">
                      <div className="card-body">
                        <p className="title">{lead.name}</p>
                        <p>{lead.status}</p>
                      </div>
                    </div>
                  ))
                }
              </div>
              <div className="lead-counts" style={{margin:"3rem"}}>
                    <div className="count-card new">
                      <p className="label">New Leads</p>
                      <p className="value">{leadCounts.New}</p>
                    </div>

                    <div className="count-card contacted">
                      <p className="label">Contacted</p>
                      <p className="value">{leadCounts.Contacted}</p>
                    </div>

                    <div className="count-card qualified">
                      <p className="label">Qualified</p>
                      <p className="value">{leadCounts.Qualified}</p>
                    </div>

                    <div className="count-card proposal">
                      <p className="label">Proposal Sent</p>
                      <p className="value">{leadCounts.ProposalSent}</p>
                    </div>

                    <div className="count-card closed">
                      <p className="label">Closed</p>
                      <p className="value">{leadCounts.Closed}</p>
                    </div>
                </div>
                <div>
                   {/* <img src={HomeImage} alt="home" style={{width:"100%"}}/> */}
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
