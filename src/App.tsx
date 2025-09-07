import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import { LeadPage } from './pages/LeadPage'
import SalesAgentPage from './pages/SalesAgentPage'
import AddLeads from './pages/AddLeads'
import AddAgents from './pages/AddAgent'
import LeadDetailPage from './pages/LeadDetailPage'
import EditLeads from './pages/EditLead'
import LeadByAgent from './pages/LeadByAgent'
import Report from './pages/Report'


function App() {
 
  return (
    <>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/leads" element={<LeadPage />} />
        <Route path="/sales" element={<SalesAgentPage />} />
        <Route path="/add-leads" element={<AddLeads />} />
        <Route path="/add-agents" element={<AddAgents />} />
        <Route path="/lead/:id" element={<LeadDetailPage />} />
        <Route path="/edit-lead/:id" element={<EditLeads />} />
        <Route path="/lead-by-agent/:id" element={<LeadByAgent />} />
        <Route path="/report" element={<Report />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
