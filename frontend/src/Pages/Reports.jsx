import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import Header from "../components/Header";

function Reports() {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:5000/reports/onleave")
      .then(res => setData(res.data));

    axios.get("http://localhost:5000/reports/onleave/count")
      .then(res => setTotal(res.data.TotalOnLeave));
  }, []);

  return (
    <Layout>
      <Header title="Reports" />

      <div className="bg-white p-6 rounded-2xl">

        <div className="mb-4 text-xl font-bold">
          Total Employees On Leave: {total}
        </div>

        <table className="w-full">
          <thead>
            <tr>
              <th>Department</th>
              <th>Employee</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {data.map((d, i) => (
              <tr key={i}>
                <td>{d.DepartName}</td>
                <td>{d.EmpFirstName} {d.EmpLastName}</td>
                <td>{d.EmpStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </Layout>
  );
}

export default Reports;