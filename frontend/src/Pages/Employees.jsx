import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import Header from "../components/Header";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const getEmployees = async () => {
    const res = await axios.get("http://localhost:5000/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    getEmployees();
  }, []);

  const handleSearch = async (e) => {
    setSearch(e.target.value);

    if (e.target.value === "") {
      getEmployees();
      return;
    }

    const res = await axios.get(
      `http://localhost:5000/employees/search/${e.target.value}`
    );

    setEmployees(res.data);
  };

  const deleteEmployee = async (id) => {
    await axios.delete(`http://localhost:5000/employees/${id}`);
    getEmployees();
  };

  return (
    <Layout>
      <Header title="Employees" />

      <div className="bg-white p-6 rounded-2xl shadow">

        <div className="flex justify-between mb-4">

          <input
            value={search}
            onChange={handleSearch}
            placeholder="Search employee..."
            className="border p-3 rounded-xl w-1/2"
          />

          <Link
            to="/employees/add"
            className="bg-green-600 text-white px-4 py-2 rounded-xl"
          >
            + Add Employee
          </Link>

        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((e) => (
              <tr key={e.EmpID} className="border-b">

                <td>{e.EmpFirstName} {e.EmpLastName}</td>
                <td>{e.EmpTelephone}</td>
                <td>{e.EmpEmail}</td>
                <td>{e.EmpStatus}</td>

                <td className="space-x-2">

                  <Link
                    to={`/employees/edit/${e.EmpID}`}
                    className="text-blue-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteEmployee(e.EmpID)}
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
    </Layout>
  );
}

export default Employees;