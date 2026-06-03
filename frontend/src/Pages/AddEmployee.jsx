import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

function AddEmployee() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);

  const [form, setForm] = useState({
    EmpFirstName: "",
    EmpLastName: "",
    EmpDateOfBirth: "",
    EmpGender: "",
    EmpAddress: "",
    EmpTelephone: "",
    EmpEmail: "",
    EmpHireDate: "",
    EmpStatus: "Leave",
    DepartID: "",
    PosID: "",
  });

  useEffect(() => {
    axios.get("http://localhost:5000/departments/geet")
      .then(res => setDepartments(res.data));

    axios.get("http://localhost:5000/positions")
      .then(res => setPositions(res.data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    await axios.post("http://localhost:5000/employees", form);
    navigate("/employees");
  };

  return (
    <Layout>
      <Header title="Add Employee" />

      <div className="bg-white p-6 rounded-2xl grid md:grid-cols-2 gap-4">

        {Object.keys(form).map((key) => (
          key !== "DepartID" && key !== "PosID" && key !== "EmpStatus" ? (
            <input
              key={key}
              name={key}
              placeholder={key}
              value={form[key]}
              onChange={handleChange}
              className="border p-3 rounded-xl"
            />
          ) : null
        ))}

        <select
          name="DepartID"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        >
          <option>Select Department</option>
          {departments.map(d => (
            <option key={d.DepartID} value={d.DepartID}>
              {d.DepartName}
            </option>
          ))}
        </select>

        <select
          name="PosID"
          onChange={handleChange}
          className="border p-3 rounded-xl"
        >
          <option>Select Position</option>
          {positions.map(p => (
            <option key={p.PosID} value={p.PosID}>
              {p.PosName}
            </option>
          ))}
        </select>

        <button
          onClick={submit}
          className="bg-blue-600 text-white p-3 rounded-xl md:col-span-2"
        >
          Save Employee
        </button>

      </div>
    </Layout>
  );
}

export default AddEmployee;