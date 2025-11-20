import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import BackupManager from "./components/BackupManager";
import SyncStatus from "./components/SyncStatus";

// Import das páginas
import Dashboard from "./pages/Dashboard";
import AllDoctors from "./pages/AllDoctors";
import Funnel from "./pages/Funnel";
import DoctorFormPage from "./pages/DoctorFormPage";
import DoctorDetailPage from "./pages/DoctorDetailPage";
import TasksPage from "./pages/TasksPage";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 px-3 py-4 sm:p-6">

      {/* MENU */}
      <nav className="mb-8">
        <div className="bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 border border-blue-100 rounded-2xl shadow-sm p-4 md:p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-blue-500 font-semibold">Meu CRM Médico</p>
            <h1 className="text-lg md:text-xl font-bold text-blue-900">Organize seu marketing e acompanhe seu funil com clareza</h1>
          </div>
          <div className="flex gap-2 md:gap-4 flex-wrap">
            {[
              { to: "/", label: "Dashboard", icon: "🏠" },
              { to: "/all", label: "Médicos", icon: "📋" },
              { to: "/funnel", label: "Funil", icon: "🔁" },
              { to: "/tasks", label: "Tarefas", icon: "📝" },
              { to: "/new", label: "Novo Médico", icon: "➕" },
            ].map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-white text-blue-700 shadow"
                      : "text-blue-600 hover:bg-white/70"
                  }`
                }
              >
                <span className="mr-1">{icon}</span>
                {label}
              </NavLink>
            ))}
            <div className="hidden md:block h-8 w-px bg-blue-200 self-center" />
            <div className="flex items-center gap-2">
              <SyncStatus />
              <BackupManager />
            </div>
          </div>
        </div>
      </nav>

      {/* ROTAS */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/all" element={<AllDoctors />} />
        <Route path="/funnel" element={<Funnel />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/new" element={<DoctorFormPage />} />
        <Route path="/edit/:id" element={<DoctorFormPage />} />
        <Route path="/doctor/:id" element={<DoctorDetailPage />} />
      </Routes>
    </div>
  );
}
