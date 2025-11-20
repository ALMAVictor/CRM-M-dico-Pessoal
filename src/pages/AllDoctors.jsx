import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDoctors } from "../hooks/useDoctors";
import { useToast } from "../components/ToastContainer";
import DoctorList from "../components/DoctorList";
import RegisterContactModal from "../components/RegisterContactModal";

export default function AllDoctors() {
  const navigate = useNavigate();
  const { doctors, deleteDoctor, addContact, addTask, getDoctorTasks } = useDoctors();
  const { showToast } = useToast();
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
      
      // Create task if next action is specified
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

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Lista de Médicos</h1>
      <DoctorList
        doctors={doctors}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onQuickContact={handleQuickContact}
        getDoctorTasks={getDoctorTasks}
      />
      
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
