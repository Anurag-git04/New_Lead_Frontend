export interface Agent {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Lead {
  id: string;
  name: string;
  source: "Website" | "Referral" | "Cold Call" | "Advertisement" | "Email" | "Other";
  salesAgent: {
    id: string;
    name: string;
  } | null;
  status: "New" | "Contacted" | "Qualified" | "Proposal Sent" | "Closed";
  tags: string[];
  timeToClose: number;
  priority: "Low" | "Medium" | "High";
  createdAt: string; 
  updatedAt: string; 
  closedAt: string | null; 
}

export interface Report {
  totalLeads: number;
  totalSales: number;
  revenue: number;
}

export interface Comment {
  id: string;      
  author: string;     
  commentText: string;         
  createdAt: string;
}
