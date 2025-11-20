import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDoctors } from "../hooks/useDoctors";
import { useToast } from "../components/ToastContainer";

/**
 * DoctorFormPage completo
 * - input oculto acionado por botão (ref)
 * - mostra fileName e preview
 * - converte imagem para base64 e salva em form.image
 * - create + edit usando useDoctors
 */

const EMPTY = {
  name: "",
  specialty: "",
  phone: "",
  email: "",
  website: "",
  social: "",
  notes: "",
  status: "lead",
  lastContact: "",
  tags: [],
  image: "",
  contacts: []
};

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function DoctorFormPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const { addDoctor, updateDoctor, getDoctor } = useDoctors();
  const { showToast } = useToast();

  const doctor = id ? getDoctor(id) : null;
  const [form, setForm] = useState(() => doctor || EMPTY);
  const [preview, setPreview] = useState(() => doctor?.image || "");
  const [fileName, setFileName] = useState(() => doctor?.image ? "imagem carregada" : "");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (id && doctor) {
      setForm(doctor);
      setPreview(doctor.image || "");
      setFileName(doctor.image ? "imagem carregada" : "");
    } else if (!id) {
      setForm(EMPTY);
      setPreview("");
      setFileName("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleFileChange(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setFileName(f.name);
    // opcional: impedir arquivos muito grandes sem confirmação
    if (f.size > 2_000_000) {
      if (!confirm("Imagem maior que 2MB — deseja continuar mesmo assim?")) return;
    }
    try {
      const b64 = await fileToBase64(f);
      setPreview(b64);
      setForm(prev => ({ ...prev, image: b64 }));
    } catch (err) {
      console.error("Erro ao ler arquivo:", err);
      alert("Erro ao processar a imagem.");
    }
  }

  function triggerFile() {
    if (fileInputRef.current) fileInputRef.current.click();
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function validate() {
    return form.name && form.name.trim().length > 0;
  }

  function handleCancel() {
    nav(-1);
  }

  function handleSave(e) {
    e.preventDefault();
    if (!validate()) {
      showToast("Por favor preencha o nome do médico.", "warning");
      return;
    }

    try {
      if (id) {
        updateDoctor(id, form);
        showToast("Médico atualizado com sucesso!", "success");
      } else {
        addDoctor(form);
        showToast("Médico adicionado com sucesso!", "success");
      }
      setTimeout(() => nav("/all"), 500);
    } catch {
      showToast("Erro ao salvar médico. Tente novamente.", "error");
    }
  }

  return (
    <div className="max-w-3xl">
      <form onSubmit={handleSave} className="bg-white p-6 rounded-lg shadow space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">{id ? "Editar Médico" : "Novo Médico"}</h2>
          <div className="text-sm text-gray-500">Status: {form.status}</div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nome completo"
            className="border p-3 rounded"
            required
          />
          <input
            name="specialty"
            value={form.specialty}
            onChange={handleChange}
            placeholder="Especialidade"
            className="border p-3 rounded"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Telefone"
            className="border p-3 rounded"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="E-mail"
            className="border p-3 rounded"
          />

          <input
            name="website"
            value={form.website}
            onChange={handleChange}
            placeholder="Website (https://...)"
            className="border p-3 rounded md:col-span-2"
          />
          <input
            name="social"
            value={form.social}
            onChange={handleChange}
            placeholder="Instagram / LinkedIn"
            className="border p-3 rounded md:col-span-2"
          />

          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Notas sobre o médico"
            className="border p-3 rounded md:col-span-2"
          />

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags (separadas por vírgula)
            </label>
            <input
              type="text"
              value={Array.isArray(form.tags) ? form.tags.join(", ") : (form.tags || "")}
              onChange={(e) => {
                const tagsArray = e.target.value
                  .split(",")
                  .map(t => t.trim())
                  .filter(t => t.length > 0);
                setForm(prev => ({ ...prev, tags: tagsArray }));
              }}
              placeholder="Ex: Clínica grande, Interessado em X, Especialista Y"
              className="border p-3 rounded w-full"
            />
            {form.tags && form.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {form.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* upload: input oculto + botão que aciona via ref */}
        <div className="flex items-center gap-6">
          <div className="flex-1">
            <label className="block text-sm text-gray-600 mb-2">Foto do médico</label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={triggerFile}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Escolher imagem
              </button>

              <div className="text-sm text-gray-700">
                {fileName ? fileName : "Nenhum arquivo selecionado"}
              </div>
            </div>

            <div className="text-xs text-gray-500 mt-2">
              Formatos aceitos: JPG, PNG, GIF (máx. 2MB)
            </div>
          </div>

          <div>
            {preview ? (
              <img src={preview} alt="preview" className="w-28 h-28 object-cover rounded-full border" />
            ) : (
              <div className="w-28 h-28 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                sem foto
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="px-5 py-2 bg-blue-600 text-white rounded">
            Salvar
          </button>
          <button type="button" onClick={handleCancel} className="px-5 py-2 border rounded">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
