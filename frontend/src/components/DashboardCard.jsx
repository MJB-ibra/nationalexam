function DashboardCard({
  title,
  value,
  icon,
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:scale-105 transition">

      <div className="flex justify-between items-center">

        <div>
          <h3 className="text-gray-500 dark:text-gray-400">
            {title}
          </h3>

          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mt-2">
            {value}
          </h1>
        </div>

        <div className="text-4xl">
          {icon}
        </div>

      </div>

    </div>
  );
}

export default DashboardCard;