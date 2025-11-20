import React from "react";

export default function DoctorForm({ form, setForm, onSave, onCancel }) {
  return (
    <form
      onSubmit={onSave}
      className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 space-y-4"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <input
          className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Nome completo"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Especialidade"
          value={form.specialty}
          onChange={(e) => setForm({ ...form, specialty: e.target.value })}
        />

        <input
          className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Telefone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <input
          className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="E-mail"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 md:col-span-2"
          placeholder="Website (https://...)"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />

        <input
          className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 md:col-span-2"
          placeholder="Instagram / LinkedIn"
          value={form.social}
          onChange={(e) => setForm({ ...form, social: e.target.value })}
        />

        <textarea
          className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 md:col-span-2"
          rows="3"
          placeholder="Notas sobre o médico"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
        />
      </div>

      <div className="flex gap-3">
        <button
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          type="submit"
        >
          Salvar
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 border rounded-lg hover:bg-gray-100"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
