import React, { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDoctors } from "../hooks/useDoctors";
import ContactHistory from "../components/ContactHistory";
import RegisterContactModal from "../components/RegisterContactModal";
import TaskList from "../components/TaskList";
import DoctorIdeas from "../components/DoctorIdeas";
import DoctorTimeline from "../components/DoctorTimeline";

export default function DoctorDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getDoctor, addContact, addTask, getDoctorTasks, completeTask, deleteTask, addIdea, deleteIdea, tasks } = useDoctors();
  
  const doctor = getDoctor(id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskForm, setTaskForm] = useState({ title: "", description: "", dueDate: "" });

  const ideaInputRef = useRef(null);
  const tasksSectionRef = useRef(null);

  if (!doctor) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">Médico não encontrado</p>
        <button
          onClick={() => navigate("/all")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Voltar
        </button>
      </div>
    );
  }

  const doctorPendingTasks = getDoctorTasks(doctor.id);
  const doctorAllTasks = tasks.filter(t => t.doctorId === doctor.id);
  const contacts = doctor.contacts || [];

  function handleSaveContact(contactData) {
    addContact(doctor.id, contactData);
    
    if (contactData.nextAction && contactData.nextActionDate) {
      addTask({
        doctorId: doctor.id,
        title: contactData.nextAction,
        description: `Próxima ação para ${doctor.name}`,
        dueDate: contactData.nextActionDate
      });
    }
  }

  function handleTaskSubmit(e) {
    e.preventDefault();
    if (!taskForm.title.trim()) return;
    addTask({
      doctorId: doctor.id,
      title: taskForm.title.trim(),
      description: taskForm.description.trim(),
      dueDate: taskForm.dueDate || null
    });
    setTaskForm({ title: "", description: "", dueDate: "" });
  }

  function getWhatsAppLink(phone) {
    if (!phone) return null;
    const cleanPhone = phone.replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}`;
  }

  function getEmailLink(email) {
    if (!email) return null;
    return `mailto:${email}`;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 px-2">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">{doctor.name}</h1>
          <p className="text-gray-600 text-lg">{doctor.specialty}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => navigate(`/edit/${doctor.id}`)}
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            ✏️ Editar
          </button>
          <button
            onClick={() => navigate("/all")}
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            ← Voltar
          </button>
        </div>
      </div>

      <div className="sticky top-2 z-20 bg-white/80 backdrop-blur rounded-2xl shadow flex flex-wrap gap-2 p-3">
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex-1 min-w-[140px] px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold"
        >
          ➕ Contato
        </button>
        <button
          onClick={() => {
            ideaInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
            ideaInputRef.current?.focus();
          }}
          className="flex-1 min-w-[140px] px-4 py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold"
        >
          💡 Anotar ideia
        </button>
        <button
          onClick={() => {
            tasksSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
          }}
          className="flex-1 min-w-[140px] px-4 py-2 bg-amber-500 text-white rounded-xl text-sm font-semibold"
        >
          📝 Nova tarefa
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Contact Info */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Informações de Contato</h2>
          <div className="space-y-3">
            {doctor.phone && (
              <div>
                <span className="text-sm text-gray-600">Telefone:</span>
                <a
                  href={getWhatsAppLink(doctor.phone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-blue-600 hover:text-blue-700"
                >
                  💬 {doctor.phone}
                </a>
              </div>
            )}
            {doctor.email && (
              <div>
                <span className="text-sm text-gray-600">Email:</span>
                <a
                  href={getEmailLink(doctor.email)}
                  className="ml-2 text-blue-600 hover:text-blue-700"
                >
                  📧 {doctor.email}
                </a>
              </div>
            )}
            {doctor.website && (
              <div>
                <span className="text-sm text-gray-600">Website:</span>
                <a
                  href={doctor.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-blue-600 hover:text-blue-700"
                >
                  🌐 {doctor.website}
                </a>
              </div>
            )}
            {doctor.social && (
              <div>
                <span className="text-sm text-gray-600">Social:</span>
                <span className="ml-2">{doctor.social}</span>
              </div>
            )}
            {doctor.status && (
              <div>
                <span className="text-sm text-gray-600">Status:</span>
                <span className={`ml-2 px-2 py-1 rounded text-xs font-medium ${
                  doctor.status === "lead" ? "bg-blue-100 text-blue-800" :
                  doctor.status === "contacted" ? "bg-yellow-100 text-yellow-800" :
                  doctor.status === "client" ? "bg-green-100 text-green-800" :
                  doctor.status === "rejected" ? "bg-red-100 text-red-800" :
                  "bg-gray-100 text-gray-800"
                }`}>
                  {doctor.status === "lead" ? "Lead" :
                   doctor.status === "contacted" ? "Contactado" :
                   doctor.status === "client" ? "Cliente" :
                   doctor.status === "rejected" ? "Perdido" : doctor.status}
                </span>
              </div>
            )}
            {doctor.tags && doctor.tags.length > 0 && (
              <div>
                <span className="text-sm text-gray-600">Tags:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {doctor.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Notes */}
        {doctor.notes && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Notas</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{doctor.notes}</p>
          </div>
        )}
      </div>

      {/* Tasks */}
      <div ref={tasksSectionRef} className="bg-white p-6 rounded-lg shadow space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Tarefas vinculadas</h2>
            <p className="text-sm text-gray-500">Crie próximos passos específicos para {doctor.name}</p>
          </div>
        </div>

        <form onSubmit={handleTaskSubmit} className="grid gap-3 md:grid-cols-2">
          <input
            className="border rounded-lg px-3 py-2"
            placeholder="Título da tarefa"
            value={taskForm.title}
            onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
            required
          />
          <input
            type="datetime-local"
            className="border rounded-lg px-3 py-2"
            value={taskForm.dueDate}
            onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
          />
          <textarea
            className="border rounded-lg px-3 py-2 md:col-span-2"
            rows={2}
            placeholder="Detalhes ou próximos passos"
            value={taskForm.description}
            onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
          />
          <div className="md:col-span-2 flex justify-end">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Adicionar tarefa
            </button>
          </div>
        </form>

        {doctorPendingTasks.length > 0 ? (
          <TaskList
            tasks={doctorPendingTasks}
            onComplete={completeTask}
            onDelete={deleteTask}
          />
        ) : (
          <p className="text-sm text-gray-500">Nenhuma tarefa pendente — ótimo trabalho!</p>
        )}
      </div>

      {/* Contact History */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Histórico de Contatos</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            ➕ Registrar Novo Contato
          </button>
        </div>
        <ContactHistory contacts={contacts} />
      </div>

      {/* Timeline */}
      <DoctorTimeline doctor={doctor} tasks={doctorAllTasks} />

      {/* Ideas */}
      <DoctorIdeas
        doctor={doctor}
        onAdd={(idea) => addIdea(doctor.id, idea)}
        onDelete={(ideaId) => deleteIdea(doctor.id, ideaId)}
        ideaInputRef={ideaInputRef}
      />

      <RegisterContactModal
        doctor={doctor}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveContact}
      />

      {/* FAB for mobile */}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-3 md:hidden">
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-14 h-14 rounded-full bg-blue-600 text-white text-2xl shadow-xl"
        >
          +
        </button>
        <button
          onClick={() => {
            ideaInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
            ideaInputRef.current?.focus();
          }}
          className="w-14 h-14 rounded-full bg-purple-500 text-white text-xl shadow-xl"
        >
          💡
        </button>
        <button
          onClick={() => tasksSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
          className="w-14 h-14 rounded-full bg-amber-500 text-white text-xl shadow-xl"
        >
          📝
        </button>
      </div>
    </div>
  );
}

