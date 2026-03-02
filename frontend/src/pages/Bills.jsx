import { useEffect, useState } from "react";
import API from "../api/api";

export default function Bills() {
  const [bills, setBills] = useState([]);
  const [form, setForm] = useState({
    doctorID: "",
    ConsultationFee: "",
    LaboratoryFee: "",
    PaymentDate: ""
  });

  // Fetch all bills
  const fetchBills = async () => {
    const res = await API.get("/bills");
    setBills(res.data);
  };

  useEffect(() => {
    fetchBills();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add new bill
  const handleAdd = async () => {
    const total = Number(form.ConsultationFee) + Number(form.LaboratoryFee);

    await API.post("/bills", {
      doctorID: form.doctorID,
      ConsultationFee: form.ConsultationFee,
      LaboratoryFee: form.LaboratoryFee,
      TotalAmount: total,
      PaymentDate: form.PaymentDate
    });

    setForm({ doctorID: "", ConsultationFee: "", LaboratoryFee: "", PaymentDate: "" });
    fetchBills();
  };

  // Delete bill
  const handleDelete = async (id) => {
    await API.delete(`/bills/${id}`);
    fetchBills();
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Bills</h1>

      <div className="mb-4 flex flex-wrap gap-2">
        <input
          type="text"
          placeholder="Doctor ID"
          name="doctorID"
          value={form.doctorID}
          onChange={handleChange}
          className="border p-2"
        />
        <input
          type="number"
          placeholder="Consultation Fee"
          name="ConsultationFee"
          value={form.ConsultationFee}
          onChange={handleChange}
          className="border p-2"
        />
        <input
          type="number"
          placeholder="Laboratory Fee"
          name="LaboratoryFee"
          value={form.LaboratoryFee}
          onChange={handleChange}
          className="border p-2"
        />
        <input
          type="date"
          name="PaymentDate"
          value={form.PaymentDate}
          onChange={handleChange}
          className="border p-2"
        />
        <button onClick={handleAdd} className="bg-purple-600 text-white p-2 rounded">Add Bill</button>
      </div>

      <table className="table-auto border-collapse border w-full">
        <thead>
          <tr>
            {["ID", "Doctor ID", "Consultation Fee", "Lab Fee", "Total", "Payment Date", "Actions"].map(h => (
              <th key={h} className="border px-2 py-1">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bills.map(b => (
            <tr key={b.PaymentNumber}>
              <td className="border px-2 py-1">{b.PaymentNumber}</td>
              <td className="border px-2 py-1">{b.doctorID}</td>
              <td className="border px-2 py-1">{b.ConsultationFee}</td>
              <td className="border px-2 py-1">{b.LaboratoryFee}</td>
              <td className="border px-2 py-1">{b.TotalAmount}</td>
              <td className="border px-2 py-1">{b.PaymentDate}</td>
              <td className="border px-2 py-1">
                <button onClick={() => handleDelete(b.PaymentNumber)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}