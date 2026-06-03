import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import DashboardCard from "../components/DashboardCard";

import {
  FaUsers,
  FaBuilding,
  FaBriefcase,
  FaFileAlt,
} from "react-icons/fa";

function Dashboard() {

  const [stats, setStats] = useState({
    employees: 0,
    departments: 0,
    positions: 0,
    reports: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/dashboard-stats");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <Layout>

      <Header title="Dashboard" />

      {/* Hero Section */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white mb-8">

        <h1 className="text-4xl font-bold">
          Human Resource Management System
        </h1>

        <p className="mt-3 text-lg">
          Manage employees, departments,
          positions and reports efficiently.
        </p>

      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <DashboardCard
          title="Employees"
          value={stats.employees}
          icon={<FaUsers />}
        />

        <DashboardCard
          title="Departments"
          value={stats.departments}
          icon={<FaBuilding />}
        />

        <DashboardCard
          title="Positions"
          value={stats.positions}
          icon={<FaBriefcase />}
        />

        <DashboardCard
          title="Reports"
          value={stats.reports}
          icon={<FaFileAlt />}
        />

      </div>

      {/* Image Banner */}

      <div className="mt-10">

        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
          alt="HRMS"
          className="rounded-3xl shadow-lg w-full h-[350px] object-cover"
        />

      </div>

    </Layout>
  );
}

export default Dashboard;