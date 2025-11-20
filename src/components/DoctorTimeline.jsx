import React, { useMemo } from "react";

export default function DoctorTimeline({ doctor, tasks }) {
  const timeline = useMemo(() => {
    const entries = [];

    (doctor.contacts || []).forEach(contact => {
      entries.push({
        id: `contact-${contact.id}`,
        type: "contact",
        title: contact.type === "call" ? "Ligação" :
               contact.type === "email" ? "Email" :
               contact.type === "whatsapp" ? "WhatsApp" :
               contact.type === "meeting" ? "Reunião" :
               contact.type === "message" ? "Mensagem" : "Contato",
        description: contact.notes,
        date: contact.date,
        meta: contact.nextAction ? `Próxima ação: ${contact.nextAction}` : ""
      });
    });

    (doctor.ideas || []).forEach(idea => {
      entries.push({
        id: `idea-${idea.id}`,
        type: "idea",
        title: "Ideia registrada",
        description: idea.text,
        date: idea.date,
        meta: idea.context
      });
    });

    (tasks || []).forEach(task => {
      entries.push({
        id: `task-${task.id}`,
        type: "task",
        title: task.completed ? "Tarefa concluída" : "Tarefa pendente",
        description: task.title,
        date: task.completed ? task.completed_at || task.completedAt : task.dueDate || task.created_at,
        meta: task.description
      });
    });

    return entries
      .filter(entry => entry.date)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [doctor, tasks]);

  function getColor(type) {
    if (type === "contact") return "border-blue-200 bg-blue-50";
    if (type === "idea") return "border-purple-200 bg-purple-50";
    return "border-amber-200 bg-amber-50";
  }

  function getIcon(type) {
    if (type === "contact") return "📞";
    if (type === "idea") return "💡";
    return "📝";
  }

  function formatDate(dateString) {
    if (!dateString) return "";
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(dateString));
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow space-y-4">
      <div>
        <h2 className="text-xl font-bold">Linha do tempo</h2>
        <p className="text-sm text-gray-500">Veja contatos, ideias e tarefas em ordem cronológica.</p>
      </div>

      {timeline.length === 0 && (
        <p className="text-sm text-gray-500">Ainda não há registros para exibir.</p>
      )}

      <div className="space-y-3">
        {timeline.map(entry => (
          <div
            key={entry.id}
            className={`border rounded-xl p-4 flex gap-3 ${getColor(entry.type)}`}
          >
            <div className="text-2xl">
              {getIcon(entry.type)}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between text-sm text-gray-500 mb-1">
                <span className="font-semibold text-gray-700">{entry.title}</span>
                <span>{formatDate(entry.date)}</span>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">{entry.description}</p>
              {entry.meta && (
                <p className="text-xs text-gray-500 mt-1">{entry.meta}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

