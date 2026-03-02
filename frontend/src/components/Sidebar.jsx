import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-60 bg-gray-800 text-white h-screen p-4">
      <ul className="space-y-4">
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/patients">Patients</Link></li>
        <li><Link to="/doctors">Doctors</Link></li>
        <li><Link to="/departments">Departments</Link></li>
        <li><Link to="/bills">Bills</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;