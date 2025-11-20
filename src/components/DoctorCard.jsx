import React from "react";
import { useNavigate } from "react-router-dom";

export default function DoctorCard({ d, onEdit, onDelete, onQuickContact, pendingTasksCount = 0 }) {
  const navigate = useNavigate();
  function formatDate(dateString) {
    if (!dateString) return null;
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Hoje";
    if (diffDays === 1) return "Ontem";
    if (diffDays < 7) return `${diffDays} dias atrás`;
    
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }).format(date);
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

  const lastContactDate = d.lastContact ? formatDate(d.lastContact) : null;
  const daysSinceContact = d.lastContact 
    ? Math.ceil((new Date() - new Date(d.lastContact)) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <div 
      className="bg-white p-5 rounded-xl shadow border border-gray-200 flex flex-col md:flex-row justify-between gap-4 cursor-pointer hover:shadow-lg transition"
      onClick={(e) => {
        // Don't navigate if clicking on buttons
        if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return;
        navigate(`/doctor/${d.id}`);
      }}
    >
      <div className="flex-1 space-y-2">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{d.name}</h3>
            <p className="text-gray-500">{d.specialty}</p>
          </div>
          {d.status && (
            <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
              d.status === "lead" ? "bg-blue-100 text-blue-800" :
              d.status === "contacted" ? "bg-yellow-100 text-yellow-800" :
              d.status === "client" ? "bg-green-100 text-green-800" :
              d.status === "rejected" ? "bg-red-100 text-red-800" :
              "bg-gray-100 text-gray-800"
            }`}>
              {d.status === "lead" ? "Lead" :
               d.status === "contacted" ? "Contactado" :
               d.status === "client" ? "Cliente" :
               d.status === "rejected" ? "Perdido" : d.status}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          {d.phone && (
            <a
              href={getWhatsAppLink(d.phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1"
            >
              💬 {d.phone}
            </a>
          )}
          {d.email && (
            <a
              href={getEmailLink(d.email)}
              className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              📧 {d.email}
            </a>
          )}
        </div>

        {lastContactDate && (
          <div className="text-xs text-gray-500">
            Último contato: {lastContactDate}
            {daysSinceContact > 30 && (
              <span className="ml-2 text-orange-600 font-semibold">
                ⚠️ {daysSinceContact} dias sem contato
              </span>
            )}
          </div>
        )}

        {pendingTasksCount > 0 && (
          <div className="text-xs text-orange-600 font-semibold">
            ⚠️ {pendingTasksCount} tarefa{pendingTasksCount > 1 ? 's' : ''} pendente{pendingTasksCount > 1 ? 's' : ''}
          </div>
        )}

        {d.tags && d.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {d.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {d.notes && (
          <p className="text-gray-600 bg-gray-50 p-2 rounded-lg text-sm">
            {d.notes}
          </p>
        )}
      </div>

      <div className="flex gap-2 flex-col items-start">
        <button
          onClick={() => onQuickContact(d.id)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 w-full"
        >
          📝 Registrar contato
        </button>

        <button
          onClick={() => onEdit(d.id)}
          className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-100 w-full"
        >
          ✏️ Editar
        </button>

        <button
          onClick={() => onDelete(d.id)}
          className="px-4 py-2 border rounded-lg text-sm text-red-600 hover:bg-red-50 w-full"
        >
          🗑️ Remover
        </button>
      </div>
    </div>
  );
}
