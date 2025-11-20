import React from "react";

export default function TaskList({ tasks, onComplete, onDelete }) {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="text-center py-4 text-gray-500 text-sm">
        Nenhuma tarefa pendente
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

  function isOverdue(dateString) {
    if (!dateString) return false;
    return new Date(dateString) < new Date();
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`p-3 rounded-lg border ${
            isOverdue(task.dueDate)
              ? "bg-red-50 border-red-200"
              : "bg-white border-gray-200"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onComplete(task.id)}
                  className="mt-1"
                />
                <span
                  className={task.completed ? "line-through text-gray-500" : ""}
                >
                  {task.title}
                </span>
              </div>
              {task.description && (
                <p className="text-sm text-gray-600 ml-6 mt-1">
                  {task.description}
                </p>
              )}
              {task.dueDate && (
                <p
                  className={`text-xs ml-6 mt-1 ${
                    isOverdue(task.dueDate) ? "text-red-600 font-semibold" : "text-gray-500"
                  }`}
                >
                  {isOverdue(task.dueDate) && "⚠️ "}
                  Prazo: {formatDate(task.dueDate)}
                </p>
              )}
            </div>
            <button
              onClick={() => onDelete(task.id)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

