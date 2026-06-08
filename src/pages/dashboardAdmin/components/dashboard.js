import React from "react";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";

export default function Dashboard() {
  const stats = [
    { title: "Total Projects", value: "124" },
    { title: "Active Tasks", value: "38" },
    { title: "Open Issues", value: "12" },
    { title: "Team Members", value: "48" },
  ];

  const projects = [
    { name: "ERP System", team: "Frontend", status: "Active", progress: 80 },
    { name: "HR Dashboard", team: "Backend", status: "Pending", progress: 45 },
    { name: "Mobile Apps", team: "Mobile", status: "Review", progress: 92 },
  ];

  return (
    <>
      {/* HEADER */}
      <header className="bg-white dark:bg-slate-900 h-20 px-6 flex items-center justify-between shadow-sm dark:shadow-slate-950/50">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-slate-100">
            Dashboard
          </h1>

          <p className="text-sm text-gray-500 dark:text-slate-300">
            Welcome back, Administrator
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-gray-100 dark:bg-slate-800 px-4 py-2 rounded-xl">
            <FaSearch className="text-gray-400 dark:text-slate-300" />

            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none ml-3 text-gray-800 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-400"
            />
          </div>

          <button className="w-11 h-11 rounded-xl bg-gray-100 dark:bg-slate-800 flex items-center justify-center">
            <FaBell className="text-gray-700 dark:text-slate-100" />
          </button>

          <div className="flex items-center gap-3">
            <FaUserCircle
              size={40}
              className="text-[#001d55] dark:text-slate-100"
            />

            <div className="hidden md:block">
              <h3 className="font-semibold text-gray-900 dark:text-slate-100">
                Admin
              </h3>

              <p className="text-xs text-gray-500 dark:text-slate-300">
                Administrator
              </p>
            </div>
          </div>
        </div>
      </header>


      {/* BODY */}
      <div className="p-6">
        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm p-6 border border-transparent dark:border-slate-800"
            >
              <p className="text-gray-500 dark:text-slate-300 text-sm">
                {item.title}
              </p>

              <h2 className="text-4xl font-bold mt-2 text-[#001d55] dark:text-slate-100">
                {item.value}
              </h2>
            </div>
          ))}

        </div>

        {/* CONTENT GRID */}
        <div className="grid xl:grid-cols-3 gap-6">
          {/* LEFT */}
          <div className="xl:col-span-2">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm p-6 border border-transparent dark:border-slate-800">
              <h2 className="font-bold text-lg mb-5 text-gray-900 dark:text-slate-100">
                Recent Projects
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-slate-800">
                      <th className="text-left py-3 text-gray-700 dark:text-slate-300">
                        Project
                      </th>
                      <th className="text-left py-3 text-gray-700 dark:text-slate-300">
                        Team
                      </th>
                      <th className="text-left py-3 text-gray-700 dark:text-slate-300">
                        Status
                      </th>
                      <th className="text-left py-3 text-gray-700 dark:text-slate-300">
                        Progress
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {projects.map((p) => (
                      <tr
                        key={p.name}
                        className="border-b border-gray-200 dark:border-slate-800"
                      >
                        <td className="py-4 text-gray-900 dark:text-slate-100">
                          {p.name}
                        </td>

                        <td className="text-gray-700 dark:text-slate-300">
                          {p.team}
                        </td>

                        <td>
                          <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-200 px-3 py-1 rounded-full text-xs">
                            {p.status}
                          </span>
                        </td>

                        <td className="text-gray-700 dark:text-slate-300">
                          {p.progress}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* RIGHT - Project Progress */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm p-6 border border-transparent dark:border-slate-800">
            <h2 className="font-bold text-lg mb-5 text-gray-900 dark:text-slate-100">
              Project Progress
            </h2>

            <div className="space-y-4">
              {projects.map((p) => (
                <div key={p.name}>
                  <div className="flex justify-between mb-2">
                    <div className="font-medium text-gray-900 dark:text-slate-100">
                      {p.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-slate-300">
                      {p.progress}%
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 dark:bg-slate-800 h-2 rounded-full">
                    <div
                      className="h-2 rounded-full bg-[#001d55] dark:bg-slate-100"
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
