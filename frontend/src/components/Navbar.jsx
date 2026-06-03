import { useState } from "react";

function Navbar() {
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setDark(!dark);
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow px-6 py-4 flex justify-between items-center">

      <h1 className="font-bold text-2xl dark:text-white">
        HRMS
      </h1>

      <button
        onClick={toggleTheme}
        className="bg-blue-600 text-white px-4 py-2 rounded-xl"
      >
        {dark ? "Light" : "Dark"}
      </button>

    </div>
  );
}

export default Navbar;