import React, { useState } from "react";

export default function DoctorIdeas({ doctor, onAdd, onDelete, ideaInputRef }) {
  const [ideaText, setIdeaText] = useState("");
  const [context, setContext] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!ideaText.trim()) return;
    onAdd({
      text: ideaText.trim(),
      context: context.trim(),
    });
    setIdeaText("");
    setContext("");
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
        <h2 className="text-xl font-bold">Banco de ideias</h2>
        <p className="text-sm text-gray-500">Anote insights, campanhas e oportunidades para retomar com {doctor.name}.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          ref={ideaInputRef}
          className="w-full border p-3 rounded-lg"
          placeholder="Ex: Oferecer campanha de conteúdo para Instagram focado em X..."
          value={ideaText}
          onChange={(e) => setIdeaText(e.target.value)}
          rows={3}
        />
        <input
          className="w-full border p-3 rounded-lg"
          placeholder="Contexto / próximo passo (opcional)"
          value={context}
          onChange={(e) => setContext(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Salvar ideia
        </button>
      </form>

      <div className="space-y-3">
        {(doctor.ideas || []).length === 0 && (
          <p className="text-sm text-gray-500">Nenhuma ideia registrada ainda.</p>
        )}

        {(doctor.ideas || []).map((idea) => (
          <div
            key={idea.id}
            className="border border-blue-100 bg-blue-50 rounded-xl p-4"
          >
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm text-blue-800 font-semibold">
                {formatDate(idea.date)}
              </p>
              <button
                onClick={() => onDelete(idea.id)}
                className="text-xs text-red-500 hover:text-red-600"
              >
                Remover
              </button>
            </div>
            <p className="text-gray-700 whitespace-pre-wrap">{idea.text}</p>
            {idea.context && (
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-medium text-gray-700">Contexto:</span> {idea.context}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

