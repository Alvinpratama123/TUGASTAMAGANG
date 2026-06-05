"use client";

export default function SettingsTema({ theme, setTheme }) {
  return (
    <div className="p-8">
      <div
        className={`p-6 rounded-2xl transition ${
          theme === "dark"
            ? "bg-slate-800 text-white"
            : "bg-white text-black"
        }`}
      >
        <h1 className="text-3xl font-bold mb-6">
          Settings Tema
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() => setTheme("light")}
            className={`px-4 py-2 rounded ${
              theme === "light"
                ? "bg-blue-500 text-white"
                : "border"
            }`}
          >
            Light Mode
          </button>

          <button
            onClick={() => setTheme("dark")}
            className={`px-4 py-2 rounded ${
              theme === "dark"
                ? "bg-blue-500 text-white"
                : "border"
            }`}
          >
            Dark Mode
          </button>
        </div>

        <p className="mt-6">
          Theme aktif: <b>{theme}</b>
        </p>
      </div>
    </div>
  );
}