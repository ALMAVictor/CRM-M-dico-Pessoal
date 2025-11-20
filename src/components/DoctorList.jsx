import React, { useState } from "react";
import DoctorCard from "./DoctorCard";

export default function DoctorList({ doctors, onEdit, onDelete, onQuickContact, getDoctorTasks }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [tagFilter, setTagFilter] = useState("");

  // Get all unique tags
  const allTags = Array.from(
    new Set(
      doctors.flatMap(d => (d.tags || []))
    )
  ).sort();

  const filtered = doctors.filter((d) => {
    // Garantir que status tenha um valor padrão
    const status = d.status || "lead";
    if (filter && status !== filter) return false;

    // Tag filter
    if (tagFilter && (!d.tags || !d.tags.includes(tagFilter))) return false;

    const q = query.toLowerCase();
    return (
      (d.name || "").toLowerCase().includes(q) ||
      (d.specialty || "").toLowerCase().includes(q) ||
      (d.tags || []).some(tag => tag.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-4">
      <div className="flex gap-3 items-center flex-wrap">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2 rounded-lg flex-1 min-w-[200px]"
          placeholder="Pesquisar por nome, especialidade ou tag..."
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded-lg"
        >
          <option value="">Todos os status</option>
          <option value="lead">Lead</option>
          <option value="contacted">Contactado</option>
          <option value="client">Cliente</option>
          <option value="rejected">Perdido</option>
        </select>

        {allTags.length > 0 && (
          <select
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
            className="border p-2 rounded-lg"
          >
            <option value="">Todas as tags</option>
            {allTags.map(tag => (
              <option key={tag} value={tag}>#{tag}</option>
            ))}
          </select>
        )}
      </div>

      {filtered.length === 0 && (
        <p className="text-gray-600 text-sm">Nenhum médico encontrado.</p>
      )}

      <div className="grid gap-4">
        {filtered.map((d) => {
          const pendingTasks = getDoctorTasks ? getDoctorTasks(d.id) : [];
          return (
            <DoctorCard
              key={d.id}
              d={d}
              onEdit={onEdit}
              onDelete={onDelete}
              onQuickContact={onQuickContact}
              pendingTasksCount={pendingTasks.length}
            />
          );
        })}
      </div>
    </div>
  );
}
