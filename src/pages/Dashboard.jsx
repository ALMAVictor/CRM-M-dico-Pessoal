import React from "react";
import { useNavigate } from "react-router-dom";
import { useDoctors } from "../hooks/useDoctors";
import { useToast } from "../components/ToastContainer";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const navigate = useNavigate();
  const { doctors, getAllPendingTasks, completeTask, deleteTask, getDoctor } = useDoctors();
  const { showToast } = useToast();

  const stats = {
    total: doctors.length,
    leads: doctors.filter(d => (d.status || "lead") === "lead").length,
    contacted: doctors.filter(d => d.status === "contacted").length,
    clients: doctors.filter(d => d.status === "client").length,
    rejected: doctors.filter(d => d.status === "rejected").length,
  };

  const pendingTasks = getAllPendingTasks();
  const overdueTasks = pendingTasks.filter(t => {
    if (!t.dueDate) return false;
    return new Date(t.dueDate) < new Date();
  });

  const upcomingTasks = pendingTasks
    .filter(t => {
      if (!t.dueDate) return false;
      const dueDate = new Date(t.dueDate);
      const today = new Date();
      const diffTime = dueDate - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays >= 0 && diffDays <= 7;
    })
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5);

  // Doctors that need attention (no contact in 30+ days)
  const doctorsNeedingAttention = doctors.filter(d => {
    if (!d.lastContact) return true;
    const daysSinceContact = Math.ceil(
      (new Date() - new Date(d.lastContact)) / (1000 * 60 * 60 * 24)
    );
    return daysSinceContact > 30 && d.status !== "client" && d.status !== "rejected";
  }).slice(0, 5);

  // Calculate conversion rate
  const conversionRate = stats.leads > 0 
    ? ((stats.clients / stats.leads) * 100).toFixed(1) 
    : 0;

  function handleTaskComplete(taskId) {
    completeTask(taskId);
    showToast("Tarefa concluída!", "success");
  }

  function handleTaskDelete(taskId) {
    deleteTask(taskId);
    showToast("Tarefa removida", "info");
  }

  function handleDoctorClick(doctorId) {
    navigate(`/edit/${doctorId}`);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-blue-600">{stats.leads}</div>
          <div className="text-sm text-gray-600">Leads</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-yellow-600">{stats.contacted}</div>
          <div className="text-sm text-gray-600">Contactados</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-green-600">{stats.clients}</div>
          <div className="text-sm text-gray-600">Clientes</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
          <div className="text-sm text-gray-600">Perdidos</div>
        </div>
      </div>

      {conversionRate > 0 && (
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="text-lg font-semibold text-gray-700">
            Taxa de Conversão: <span className="text-green-600">{conversionRate}%</span>
          </div>
          <div className="text-sm text-gray-500 mt-1">
            {stats.clients} clientes de {stats.leads} leads iniciais
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Pending Tasks */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Tarefas Pendentes</h2>
            {overdueTasks.length > 0 && (
              <span className="text-sm text-red-600 font-semibold">
                ⚠️ {overdueTasks.length} atrasada{overdueTasks.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
          {upcomingTasks.length > 0 ? (
            <TaskList
              tasks={upcomingTasks}
              onComplete={handleTaskComplete}
              onDelete={handleTaskDelete}
            />
          ) : (
            <p className="text-gray-500 text-sm">Nenhuma tarefa pendente para os próximos 7 dias</p>
          )}
          {pendingTasks.length > 5 && (
            <button
              onClick={() => navigate("/tasks")}
              className="mt-4 text-sm text-blue-600 hover:text-blue-700"
            >
              Ver todas as {pendingTasks.length} tarefas →
            </button>
          )}
        </div>

        {/* Doctors Needing Attention */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Precisam de Atenção</h2>
          {doctorsNeedingAttention.length > 0 ? (
            <div className="space-y-2">
              {doctorsNeedingAttention.map(doctor => {
                const daysSince = doctor.lastContact
                  ? Math.ceil((new Date() - new Date(doctor.lastContact)) / (1000 * 60 * 60 * 24))
                  : "Nunca";
                return (
                  <div
                    key={doctor.id}
                    onClick={() => handleDoctorClick(doctor.id)}
                    className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition"
                  >
                    <div className="font-semibold">{doctor.name}</div>
                    <div className="text-sm text-gray-600">
                      {daysSince === "Nunca" 
                        ? "Sem contato registrado"
                        : `${daysSince} dias sem contato`}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">Todos os médicos estão em dia! 🎉</p>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Ações Rápidas</h2>
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => navigate("/new")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            ➕ Adicionar Novo Médico
          </button>
          <button
            onClick={() => navigate("/all")}
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            📋 Ver Todos os Médicos
          </button>
          <button
            onClick={() => navigate("/funnel")}
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            🔁 Ver Funil
          </button>
        </div>
      </div>
    </div>
  );
}
