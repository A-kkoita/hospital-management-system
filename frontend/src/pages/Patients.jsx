import { useEffect, useState } from "react";
import API from "../api/api";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    FirstName: "",
    LastName: "",
    Address: "",
    Telephone: "",
    Gender: ""
  });

  const fetchPatients = async () => {
    const res = await API.get("/patients");
    setPatients(res.data);
  };

  useEffect(() => { fetchPatients(); }, []);

  const handleAdd = async () => {
    await API.post("/patients", form);
    setForm({ FirstName:"", LastName:"", Address:"", Telephone:"", Gender:"" });
    fetchPatients();
  };

  const handleDelete = async (id) => {
    await API.delete(`/patients/${id}`);
    fetchPatients();
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Patients</h1>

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
            {["ID","FirstName","LastName","Address","Telephone","Gender","Actions"].map(h => (
              <th key={h} className="border px-2 py-1">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.patientNumber}>
              <td className="border px-2 py-1">{p.patientNumber}</td>
              <td className="border px-2 py-1">{p.FirstName}</td>
              <td className="border px-2 py-1">{p.LastName}</td>
              <td className="border px-2 py-1">{p.Address}</td>
              <td className="border px-2 py-1">{p.Telephone}</td>
              <td className="border px-2 py-1">{p.Gender}</td>
              <td className="border px-2 py-1">
                <button onClick={() => handleDelete(p.patientNumber)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}