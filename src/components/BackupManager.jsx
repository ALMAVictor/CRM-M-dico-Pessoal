import React, { useState } from "react";
import { useDoctors } from "../hooks/useDoctors";
import { useToast } from "./ToastContainer";

export default function BackupManager() {
  const { doctors, tasks } = useDoctors();
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  function exportData() {
    try {
      const data = {
        doctors,
        tasks,
        exportDate: new Date().toISOString(),
        version: "1.0"
      };
      
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `crm-medico-backup-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      showToast("Backup exportado com sucesso!", "success");
    } catch (error) {
      console.error("Erro ao exportar:", error);
      showToast("Erro ao exportar backup", "error");
    }
  }

  function importData(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        
        if (!confirm(
          `Isso irá substituir todos os dados atuais.\n` +
          `Dados no backup: ${data.doctors?.length || 0} médicos, ${data.tasks?.length || 0} tarefas.\n` +
          `Deseja continuar?`
        )) {
          return;
        }

        // Save to localStorage
        if (data.doctors) {
          localStorage.setItem("doctor_crm_v1", JSON.stringify(data.doctors));
        }
        if (data.tasks) {
          localStorage.setItem("doctor_tasks_v1", JSON.stringify(data.tasks));
        }

        showToast("Dados importados com sucesso! Recarregue a página.", "success");
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } catch (error) {
        console.error("Erro ao importar:", error);
        showToast("Erro ao importar backup. Verifique o arquivo.", "error");
      }
    };
    reader.readAsText(file);
    e.target.value = ""; // Reset input
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 border rounded-lg hover:bg-gray-100 text-sm"
      >
        💾 Backup
      </button>
    );
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow border">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold">Gerenciar Backup</h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          ×
        </button>
      </div>
      
      <div className="space-y-3">
        <div>
          <p className="text-sm text-gray-600 mb-2">
            Exportar todos os dados para um arquivo JSON
          </p>
          <button
            onClick={exportData}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            📥 Exportar Backup
          </button>
        </div>

        <div>
          <p className="text-sm text-gray-600 mb-2">
            Importar dados de um arquivo JSON (substitui dados atuais)
          </p>
          <label className="block">
            <input
              type="file"
              accept=".json"
              onChange={importData}
              className="hidden"
              id="import-file"
            />
            <span className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 cursor-pointer inline-block text-center">
              📤 Importar Backup
            </span>
          </label>
        </div>

        <div className="pt-2 border-t">
          <p className="text-xs text-gray-500">
            💡 Dica: Faça backup regularmente para não perder seus dados!
          </p>
        </div>
      </div>
    </div>
  );
}

