import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDoctors } from "../hooks/useDoctors";
import { useToast } from "../components/ToastContainer";
import DoctorCard from "../components/DoctorCard";
import RegisterContactModal from "../components/RegisterContactModal";

export default function Funnel() {
  const navigate = useNavigate();
  const { doctors, deleteDoctor, addContact, addTask, getDoctorTasks } = useDoctors();
  const { showToast } = useToast();
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stages = [
    { key: "lead", label: "Leads", color: "bg-blue-100 border-blue-300" },
    { key: "contacted", label: "Contactados", color: "bg-yellow-100 border-yellow-300" },
    { key: "client", label: "Clientes", color: "bg-green-100 border-green-300" },
    { key: "rejected", label: "Perdidos", color: "bg-red-100 border-red-300" },
  ];

  function handleEdit(id) {
    navigate(`/edit/${id}`);
  }

  function handleDelete(id) {
    const doctor = doctors.find(d => d.id === Number(id));
    if (confirm(`Tem certeza que deseja remover ${doctor?.name || "este médico"}?\n\nEsta ação não pode ser desfeita.`)) {
      deleteDoctor(id);
      showToast(`${doctor?.name || "Médico"} removido com sucesso`, "success");
    }
  }

  function handleQuickContact(id) {
    const doctor = doctors.find(d => d.id === Number(id));
    if (doctor) {
      setSelectedDoctor(doctor);
      setIsModalOpen(true);
    }
  }

  function handleSaveContact(contactData) {
    if (selectedDoctor) {
      addContact(selectedDoctor.id, contactData);
      showToast("Contato registrado com sucesso!", "success");
      
      if (contactData.nextAction && contactData.nextActionDate) {
        addTask({
          doctorId: selectedDoctor.id,
          title: contactData.nextAction,
          description: `Próxima ação para ${selectedDoctor.name}`,
          dueDate: contactData.nextActionDate
        });
        showToast("Tarefa criada automaticamente", "info");
      }
    }
  }

  // Calculate conversion rates
  const totalLeads = doctors.filter(d => (d.status || "lead") === "lead").length;
  const totalClients = doctors.filter(d => d.status === "client").length;
  const conversionRate = totalLeads > 0 ? ((totalClients / totalLeads) * 100).toFixed(1) : 0;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Funil de Vendas</h1>
        {conversionRate > 0 && (
          <div className="text-sm text-gray-600">
            Taxa de conversão: <span className="font-bold text-green-600">{conversionRate}%</span>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stages.map(stage => {
          const stageDoctors = doctors.filter(d => (d.status || "lead") === stage.key);
          return (
            <div key={stage.key} className={`${stage.color} p-4 rounded-lg border-2`}>
              <h2 className="font-bold text-lg mb-3">{stage.label}</h2>
              <div className="text-2xl font-bold mb-3">{stageDoctors.length}</div>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {stageDoctors.map(doctor => {
                  const pendingTasks = getDoctorTasks ? getDoctorTasks(doctor.id) : [];
                  return (
                    <DoctorCard
                      key={doctor.id}
                      d={doctor}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      onQuickContact={handleQuickContact}
                      pendingTasksCount={pendingTasks.length}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <RegisterContactModal
        doctor={selectedDoctor}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedDoctor(null);
        }}
        onSave={handleSaveContact}
      />
    </div>
  );
}
