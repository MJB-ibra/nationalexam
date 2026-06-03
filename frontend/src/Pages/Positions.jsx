import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import Header from "../components/Header";

function Positions() {
  const [positions, setPositions] = useState([]);

  const [form, setForm] = useState({
    PosName: "",
    RequiredQualification: "",
  });

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null); // 🔥 track edit mode

  // ================= LOAD =================
  const loadPositions = async () => {
    const res = await axios.get("http://localhost:5000/positions");
    setPositions(res.data);
  };

  useEffect(() => {
    loadPositions();
  }, []);

  // ================= INPUT =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= OPEN ADD MODAL =================
  const openAddModal = () => {
    setForm({ PosName: "", RequiredQualification: "" });
    setEditId(null);
    setOpen(true);
  };

  // ================= OPEN EDIT MODAL =================
  const openEditModal = (p) => {
    setForm({
      PosName: p.PosName,
      RequiredQualification: p.RequiredQualification,
    });
    setEditId(p.PosID);
    setOpen(true);
  };

  // ================= SAVE (ADD OR UPDATE) =================
  const savePosition = async () => {
    if (!form.PosName || !form.RequiredQualification) return;

    if (editId) {
      // UPDATE
      await axios.put(`http://localhost:5000/positions/${editId}`, form);
    } else {
      // ADD
      await axios.post("http://localhost:5000/positions", form);
    }

    setOpen(false);
    setEditId(null);
    setForm({ PosName: "", RequiredQualification: "" });
    loadPositions();
  };

  // ================= DELETE =================
  const deletePosition = async (id) => {
    await axios.delete(`http://localhost:5000/positions/${id}`);
    loadPositions();
  };

  return (
    <Layout>
      <Header title="Positions" />

      {/* ADD BUTTON */}
      <button
        onClick={openAddModal}
        className="bg-blue-600 text-white px-5 py-2 rounded-xl mb-4"
      >
        + Add Position
      </button>

      {/* TABLE */}
      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th>ID</th>
              <th>Position</th>
              <th>Qualification</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {positions.map((p) => (
              <tr key={p.PosID} className="border-b">
                <td>{p.PosID}</td>
                <td>{p.PosName}</td>
                <td>{p.RequiredQualification}</td>

                <td className="space-x-3">
                  <button
                    onClick={() => openEditModal(p)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deletePosition(p.PosID)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MODAL ================= */}
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">

          <div className="bg-white p-6 rounded-xl w-96">

            <h2 className="text-xl font-bold mb-4">
              {editId ? "Update Position" : "Add Position"}
            </h2>

            <input
              name="PosName"
              value={form.PosName}
              onChange={handleChange}
              placeholder="Position Name"
              className="border p-3 w-full rounded-xl mb-3"
            />

            <input
              name="RequiredQualification"
              value={form.RequiredQualification}
              onChange={handleChange}
              placeholder="Required Qualification"
              className="border p-3 w-full rounded-xl mb-4"
            />

            <div className="flex justify-between">

              <button
                onClick={() => setOpen(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={savePosition}
                className="bg-green-600 text-white px-4 py-2 rounded-xl"
              >
                {editId ? "Update" : "Save"}
              </button>

            </div>

          </div>
        </div>
      )}

    </Layout>
  );
}

export default Positions;