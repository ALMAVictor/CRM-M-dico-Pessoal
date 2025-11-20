import React, { useState } from "react";
import { useToast } from "./ToastContainer";

export default function RegisterContactModal({ doctor, isOpen, onClose, onSave }) {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    type: "call",
    date: new Date().toISOString().slice(0, 16),
    notes: "",
    newStatus: doctor?.status || "lead",
    nextAction: "",
    nextActionDate: ""
  });

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.notes.trim()) {
      showToast("Por favor, adicione uma nota sobre o contato.", "warning");
      return;
    }
    onSave(form);
    setForm({
      type: "call",
      date: new Date().toISOString().slice(0, 16),
      notes: "",
      newStatus: doctor?.status || "lead",
      nextAction: "",
      nextActionDate: ""
    });
    onClose();
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Registrar Contato</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          {doctor && (
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <p className="font-semibold">{doctor.name}</p>
              <p className="text-sm text-gray-600">{doctor.specialty}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tipo de Contato
                </label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full border p-2 rounded-lg"
                >
                  <option value="call">📞 Ligação</option>
                  <option value="email">📧 Email</option>
                  <option value="whatsapp">💬 WhatsApp</option>
                  <option value="meeting">🤝 Reunião</option>
                  <option value="message">💭 Mensagem</option>
                  <option value="other">📝 Outro</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Data e Hora
                </label>
                <input
                  type="datetime-local"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full border p-2 rounded-lg"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Notas do Contato *
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Descreva o que foi discutido, resultado, impressões..."
                className="w-full border p-3 rounded-lg"
                rows="4"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Atualizar Status
              </label>
              <select
                name="newStatus"
                value={form.newStatus}
                onChange={handleChange}
                className="w-full border p-2 rounded-lg"
              >
                <option value="lead">Lead</option>
                <option value="contacted">Contactado</option>
                <option value="client">Cliente</option>
                <option value="rejected">Perdido</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Próxima Ação
                </label>
                <input
                  type="text"
                  name="nextAction"
                  value={form.nextAction}
                  onChange={handleChange}
                  placeholder="Ex: Enviar proposta, Ligar em 3 dias..."
                  className="w-full border p-2 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Data da Próxima Ação
                </label>
                <input
                  type="datetime-local"
                  name="nextActionDate"
                  value={form.nextActionDate}
                  onChange={handleChange}
                  className="w-full border p-2 rounded-lg"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Salvar Contato
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded-lg hover:bg-gray-100"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

