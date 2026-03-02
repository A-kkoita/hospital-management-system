// src/components/Department.jsx
import { useEffect, useState } from "react";
import API from "../api/api";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");

  // Fetch departments
  const fetchDepartments = async () => {
    try {
      const res = await API.get("/departments");
      setDepartments(res.data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  // Add new department
  const handleAdd = async () => {
    if (!code || !name) return alert("Both code and name are required");
    try {
      await API.post("/departments", { departmentCode: code, DepartmentName: name });
      setCode("");
      setName("");
      fetchDepartments();
    } catch (error) {
      console.error("Error adding department:", error);
      alert("Failed to add department. Make sure the code is unique.");
    }
  };

  // Delete department
  const handleDelete = async (code) => {
    try {
      await API.delete(`/departments/${code}`);
      fetchDepartments();
    } catch (error) {
      console.error("Error deleting department:", error);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Departments</h1>

      {/* Add Department Form */}
      <div className="mb-4 flex gap-2">
        <input
          type="number"
          placeholder="Department Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="border p-2"
        />
        <input
          placeholder="Department Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2"
        />
        <button
          onClick={handleAdd}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Departments Table */}
      <table className="table-auto border-collapse border w-full">
        <thead>
          <tr cl>
            <th className="border px-2 py-1">Code</th>
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((d) => (
            <tr key={d.departmentCode}>
              <td className="border px-2 py-1">{d.departmentCode}</td>
              <td className="border px-2 py-1">{d.DepartmentName}</td>
              <td className="border px-2 py-1">
                <button
                  onClick={() => handleDelete(d.departmentCode)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}