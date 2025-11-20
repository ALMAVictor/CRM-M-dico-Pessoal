import React, { useMemo, useState } from "react";
import { useDoctors } from "../hooks/useDoctors";

export default function TasksPage() {
  const { doctors, tasks, addTask, updateTask, deleteTask } = useDoctors();
  const [filter, setFilter] = useState("pending");
  const [form, setForm] = useState({
    doctorId: "",
    title: "",
    description: "",
    dueDate: ""
  });

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === "pending") return !task.completed;
      if (filter === "completed") return task.completed;
      return true;
    }).sort((a, b) => {
      if (filter === "completed") {
        return new Date(b.completed_at || b.completedAt || 0) - new Date(a.completed_at || a.completedAt || 0);
      }
      return new Date(a.dueDate || a.created_at || a.createdAt || 0) - new Date(b.dueDate || b.created_at || b.createdAt || 0);
    });
  }, [tasks, filter]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    addTask({
      doctorId: form.doctorId ? Number(form.doctorId) : undefined,
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate || null,
    });
    setForm({
      doctorId: "",
      title: "",
      description: "",
      dueDate: ""
    });
  }

  function formatDate(dateString) {
    if (!dateString) return "Sem prazo";
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(dateString));
  }

  function getDoctorName(id) {
    if (!id) return "Geral";
    const doc = doctors.find(d => d.id === Number(id));
    return doc ? doc.name : "Geral";
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-blue-500 font-semibold">Planejamento</p>
          <h1 className="text-2xl font-bold text-gray-900">Central de Tarefas</h1>
          <p className="text-sm text-gray-500">Cadastre follow-ups, próximos passos e ideias rápidas</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="pending">Pendentes</option>
          <option value="completed">Concluídas</option>
          <option value="all">Todas</option>
        </select>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-5 grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">Título *</label>
          <input
            className="border rounded-lg px-3 py-2 w-full"
            placeholder="Ex: Ligar para confirmar briefing"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">Associar a um médico</label>
          <select
            className="border rounded-lg px-3 py-2 w-full"
            value={form.doctorId}
            onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
          >
            <option value="">Tarefa geral</option>
            {doctors.map(doc => (
              <option key={doc.id} value={doc.id}>{doc.name}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2 space-y-2">
          <label className="text-sm font-medium text-gray-600">Descrição</label>
          <textarea
            className="border rounded-lg px-3 py-2 w-full"
            rows={2}
            placeholder="Detalhes, links, próximos passos..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">Prazo</label>
          <input
            type="datetime-local"
            className="border rounded-lg px-3 py-2 w-full"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />
        </div>
        <div className="flex items-end justify-end">
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            ➕ Adicionar tarefa
          </button>
        </div>
      </form>

      <div className="bg-white rounded-lg shadow divide-y">
        {filteredTasks.length === 0 && (
          <p className="text-sm text-gray-500 p-4">Nenhuma tarefa nesta categoria.</p>
        )}

        {filteredTasks.map(task => (
          <div key={task.id} className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => updateTask(task.id, { completed: !task.completed })}
                  className="w-4 h-4"
                />
                <p className={`font-medium ${task.completed ? "line-through text-gray-400" : "text-gray-900"}`}>
                  {task.title}
                </p>
              </div>
              <p className="text-sm text-gray-500 mt-1">{task.description || "Sem descrição"}</p>
              <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-2">
                <span className="px-2 py-1 bg-gray-100 rounded-full">👤 {getDoctorName(task.doctorId)}</span>
                <span className="px-2 py-1 bg-gray-100 rounded-full">{formatDate(task.dueDate)}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateTask(task.id, { completed: !task.completed })}
                className="px-3 py-1 border rounded-lg text-sm"
              >
                {task.completed ? "Reabrir" : "Concluir"}
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="px-3 py-1 text-red-500 text-sm hover:text-red-600"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

