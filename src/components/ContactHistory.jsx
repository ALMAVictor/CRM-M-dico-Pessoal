import React from "react";

const contactTypeIcons = {
  call: "📞",
  email: "📧",
  whatsapp: "💬",
  meeting: "🤝",
  message: "💭",
  other: "📝"
};

const contactTypeLabels = {
  call: "Ligação",
  email: "Email",
  whatsapp: "WhatsApp",
  meeting: "Reunião",
  message: "Mensagem",
  other: "Outro"
};

export default function ContactHistory({ contacts = [] }) {
  if (!contacts || contacts.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>Nenhum contato registrado ainda.</p>
      </div>
    );
  }

  function formatDate(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  }

  return (
    <div className="space-y-3">
      {contacts.map((contact) => (
        <div
          key={contact.id}
          className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">
                {contactTypeIcons[contact.type] || "📝"}
              </span>
              <span className="font-semibold">
                {contactTypeLabels[contact.type] || "Contato"}
              </span>
            </div>
            <span className="text-sm text-gray-500">
              {formatDate(contact.date)}
            </span>
          </div>

          <p className="text-gray-700 mb-2">{contact.notes}</p>

          {contact.nextAction && (
            <div className="mt-2 pt-2 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Próxima ação:</span> {contact.nextAction}
                {contact.nextActionDate && (
                  <span className="ml-2 text-gray-500">
                    ({formatDate(contact.nextActionDate)})
                  </span>
                )}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

