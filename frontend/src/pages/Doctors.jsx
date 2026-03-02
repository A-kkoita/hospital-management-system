import { useEffect, useState } from "react";
import API from "../api/api";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    FirstName: "",
    LastName: "",
    Specialization: "",
    Telephone: "",
    departmentCode: ""
  });

  const fetchDoctors = async () => {
    const res = await API.get("/doctors");
    setDoctors(res.data);
  };

  useEffect(() => { fetchDoctors(); }, []);

  const handleAdd = async () => {
    await API.post("/doctors", form);
    setForm({ FirstName:"", LastName:"", Specialization:"", Telephone:"", departmentCode:"" });
    fetchDoctors();
  };

  const handleDelete = async (id) => {
    await API.delete(`/doctors/${id}`);
    fetchDoctors();
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Doctors</h1>

      <div className="mb-4 flex gap-2">
        {Object.keys(form).map((key) => (
          <input
            key={key}
            placeholder={key}
            className="border p-2"
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          />
        ))}
        <button onClick={handleAdd} className="bg-purple-600 text-white p-2 rounded">Add</button>
      </div>

      <table className="table-auto border-collapse border w-full">
        <thead>
          <tr>
            {["ID","FirstName","LastName","Specialization","Telephone","DeptCode","Actions"].map(h => (
              <th key={h} className="border px-2 py-1">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {doctors.map(d => (
            <tr key={d.doctorID}>
              <td className="border px-2 py-1">{d.doctorID}</td>
              <td className="border px-2 py-1">{d.FirstName}</td>
              <td className="border px-2 py-1">{d.LastName}</td>
              <td className="border px-2 py-1">{d.Specialization}</td>
              <td className="border px-2 py-1">{d.Telephone}</td>
              <td className="border px-2 py-1">{d.departmentCode}</td>
              <td className="border px-2 py-1">
                <button onClick={() => handleDelete(d.doctorID)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}