import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Departments from "./pages/Departments";
import Bills from "./pages/Bills";
import Navbar from "./components/Navbar";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      {token && <Navbar />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/patients" element={token ? <Patients /> : <Navigate to="/login" />} />
        <Route path="/doctors" element={token ? <Doctors /> : <Navigate to="/login" />} />
        <Route path="/departments" element={token ? <Departments /> : <Navigate to="/login" />} />
        <Route path="/bills" element={token ? <Bills /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;