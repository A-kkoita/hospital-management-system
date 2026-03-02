import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="flex gap-4">
        <Link to="/dashboard" className="font-bold">Hospital</Link>
        <Link to="/patients">Patients</Link>
        <Link to="/doctors">Doctors</Link>
        <Link to="/departments">Departments</Link>
        <Link to="/bills">Bills</Link>
      </div>
      <button onClick={handleLogout} className="bg-purple-800 px-3 py-1 rounded">
        Logout
      </button>
    </nav>
  );
}