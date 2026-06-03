import { Link, useNavigate  } from "react-router-dom";
import axios from "axios";

import {
  FaHome,
  FaUsers,
  FaBuilding,
  FaBriefcase,
  FaFileAlt,
} from "react-icons/fa";

function Sidebar() {

  const navigate = useNavigate();

  const handleLogout = async () => {
    await axios.get("http://localhost:5000/logout", {
      withCredentials: true,
    });

    navigate("/login");
  };
  return (
    <div className="hidden md:flex flex-col w-64 min-h-screen bg-gray-950 text-white">

      <h1 className="text-center text-3xl font-bold py-8">
        HRMS
      </h1>

      <nav className="flex flex-col gap-2 px-4">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/employees"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800"
        >
          <FaUsers />
          Employees
        </Link>

        <Link
          to="/departments"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800"
        >
          <FaBuilding />
          Departments
        </Link>

        <Link
          to="/positions"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800"
        >
          <FaBriefcase />
          Positions
        </Link>

        <Link
          to="/reports"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-800"
        >
          <FaFileAlt />
          Reports
        </Link>
        <button
          onClick={handleLogout}
          className="w-full mt-6 bg-red-600 text-white py-2 rounded-xl hover:bg-red-700"
        >
          Logout
        </button>

      </nav>

    </div>
  );
}

export default Sidebar;