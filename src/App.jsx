import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import BackupManager from "./components/BackupManager";

// Import das páginas
import Dashboard from "./pages/Dashboard";
import AllDoctors from "./pages/AllDoctors";
import Funnel from "./pages/Funnel";
import DoctorFormPage from "./pages/DoctorFormPage";
import DoctorDetailPage from "./pages/DoctorDetailPage";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* MENU */}
      <nav className="flex gap-4 mb-6 text-lg font-medium items-center justify-between">
        <div className="flex gap-4">
          <Link to="/" className="text-blue-600 hover:text-blue-800">🏠 Dashboard</Link>
          <Link to="/all" className="text-blue-600 hover:text-blue-800">📋 Lista de Médicos</Link>
          <Link to="/funnel" className="text-blue-600 hover:text-blue-800">🔁 Funil</Link>
          <Link to="/new" className="text-blue-600 hover:text-blue-800">➕ Novo Médico</Link>
        </div>
        <BackupManager />
      </nav>

      {/* ROTAS */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/all" element={<AllDoctors />} />
        <Route path="/funnel" element={<Funnel />} />
        <Route path="/new" element={<DoctorFormPage />} />
        <Route path="/edit/:id" element={<DoctorFormPage />} />
        <Route path="/doctor/:id" element={<DoctorDetailPage />} />
      </Routes>
    </div>
  );
}
