import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">Anvaya CRM</h2>
      <ul className="menu">
        <li><NavLink to='/'>Dashboard</NavLink></li>
        <li><NavLink to='/leads'>Leads</NavLink></li>
        <li><NavLink to='/sales'>Sales</NavLink></li>
        <li><NavLink to='/report'>Analytics/Report</NavLink></li>
      </ul>
    </div>
  );
}
