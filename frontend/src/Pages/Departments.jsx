import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import Header from "../components/Header";

function Departments() {
  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState({
    DepartName: "",
  });

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  // ================= LOAD =================
  const loadDepartments = async () => {
    const res = await axios.get("http://localhost:5000/departments/geet");
    setDepartments(res.data);
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  // ================= INPUT =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= OPEN ADD =================
  const openAddModal = () => {
    setForm({ DepartName: "" });
    setEditId(null);
    setOpen(true);
  };

  // ================= OPEN EDIT =================
  const openEditModal = (d) => {
    setForm({ DepartName: d.DepartName });
    setEditId(d.DepartID);
    setOpen(true);
  };

  // ================= SAVE (ADD / UPDATE) =================
  const saveDepartment = async () => {
    if (!form.DepartName) return;

    if (editId) {
      // UPDATE
      await axios.put(`http://localhost:5000/departments/${editId}`, form);
    } else {
      // ADD
      await axios.post("http://localhost:5000/departments", form);
    }

    setOpen(false);
    setEditId(null);
    setForm({ DepartName: "" });
    loadDepartments();
  };

  // ================= DELETE =================
  const deleteDepartment = async (id) => {
    await axios.delete(`http://localhost:5000/departments/${id}`);
    loadDepartments();
  };

  return (
    <Layout>
      <Header title="Departments" />

      {/* ADD BUTTON */}
      <button
        onClick={openAddModal}
        className="bg-blue-600 text-white px-5 py-2 rounded-xl mb-4"
      >
        + Add Department
      </button>

      {/* TABLE */}
      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th>ID</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {departments.map((d) => (
              <tr key={d.DepartID} className="border-b">
                <td>{d.DepartID}</td>
                <td>{d.DepartName}</td>

                <td className="space-x-3">
                  <button
                    onClick={() => openEditModal(d)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteDepartment(d.DepartID)}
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
              {editId ? "Update Department" : "Add Department"}
            </h2>

            <input
              name="DepartName"
              value={form.DepartName}
              onChange={handleChange}
              placeholder="Department Name"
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
                onClick={saveDepartment}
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

export default Departments;