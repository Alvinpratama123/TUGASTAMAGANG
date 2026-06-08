"use client";

import { HiSun, HiMoon } from "react-icons/hi2";

export default function SettingsTema({ theme, setTheme }) {
  return (
    <div className="p-4 md:p-8">
      <div
        className={`rounded-3xl p-6 md:p-8 shadow-lg transition-all duration-300 ${
          theme === "dark"
            ? "bg-slate-800 text-white"
            : "bg-white text-gray-800"
        }`}
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Theme Settings</h1>
          <p
            className={`mt-2 ${
              theme === "dark"
                ? "text-slate-400"
                : "text-gray-500"
            }`}
          >
            Pilih tampilan dashboard sesuai preferensi Anda.
          </p>
        </div>

        {/* Theme Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Light Theme */}
          <button
            onClick={() => setTheme("light")}
            className={`relative overflow-hidden border-2 rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] ${
              theme === "light"
                ? "border-blue-500 ring-4 ring-blue-100"
                : "border-gray-200 hover:border-blue-300"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-yellow-100 flex items-center justify-center">
                <HiSun className="text-yellow-500 text-3xl" />
              </div>

              <div className="text-left">
                <h3 className="font-bold text-lg">
                  Light Mode
                </h3>
                <p className="text-sm text-gray-500">
                  Tampilan terang dan bersih
                </p>
              </div>
            </div>

            <div className="mt-6 bg-gray-100 rounded-xl p-3">
              <div className="h-3 bg-white rounded mb-2"></div>
              <div className="h-3 bg-white rounded w-2/3"></div>
            </div>

            {theme === "light" && (
              <span className="absolute top-4 right-4 bg-blue-500 text-white text-xs px-3 py-1 rounded-full">
                Active
              </span>
            )}
          </button>

          {/* Dark Theme */}
          <button
            onClick={() => setTheme("dark")}
            className={`relative overflow-hidden border-2 rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] ${
              theme === "dark"
                ? "border-blue-500 ring-4 ring-blue-100"
                : "border-gray-200 hover:border-blue-300"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-slate-700 flex items-center justify-center">
                <HiMoon className="text-white text-3xl" />
              </div>

              <div className="text-left">
                <h3 className="font-bold text-lg">
                  Dark Mode
                </h3>
                <p
                  className={`text-sm ${
                    theme === "dark"
                      ? "text-slate-400"
                      : "text-gray-500"
                  }`}
                >
                  Tampilan modern dan nyaman
                </p>
              </div>
            </div>

            <div className="mt-6 bg-slate-900 rounded-xl p-3">
              <div className="h-3 bg-slate-700 rounded mb-2"></div>
              <div className="h-3 bg-slate-700 rounded w-2/3"></div>
            </div>

            {theme === "dark" && (
              <span className="absolute top-4 right-4 bg-blue-500 text-white text-xs px-3 py-1 rounded-full">
                Active
              </span>
            )}
          </button>
        </div>

        {/* Current Theme Info */}
        <div
          className={`mt-8 rounded-2xl p-4 ${
            theme === "dark"
              ? "bg-slate-700"
              : "bg-blue-50"
          }`}
        >
          <p className="font-medium">
            Theme Aktif:
            <span className="ml-2 text-blue-500 font-bold capitalize">
              {theme}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}