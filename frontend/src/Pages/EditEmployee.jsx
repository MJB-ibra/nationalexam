import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Header from "../components/Header";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:5000/employees/${id}`)
      .then(res => setForm(res.data[0]));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const update = async () => {
    await axios.put(
      `http://localhost:5000/employees/${id}`,
      form
    );

    navigate("/employees");
  };

  return (
    <Layout>
      <Header title="Edit Employee" />

      <div className="bg-white p-6 grid md:grid-cols-2 gap-4">

        {form && Object.keys(form).map(key => (
          key !== "EmpID" ? (
            <input
              key={key}
              name={key}
              value={form[key] || ""}
              onChange={handleChange}
              className="border p-3 rounded-xl"
            />
          ) : null
        ))}

        <button
          onClick={update}
          className="bg-green-600 text-white p-3 rounded-xl md:col-span-2"
        >
          Update Employee
        </button>

      </div>
    </Layout>
  );
}

export default EditEmployee;