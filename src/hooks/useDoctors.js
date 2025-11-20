import { useState, useEffect, useCallback } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

const KEY = "doctor_crm_v1";
const TASKS_KEY = "doctor_tasks_v1";

// Funções de fallback para localStorage
function loadLocal() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function loadTasksLocal() {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocal(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Erro ao salvar dados:", error);
    if (error.name === "QuotaExceededError") {
      alert("⚠️ Espaço de armazenamento insuficiente! Por favor, exporte um backup e limpe dados antigos.");
    }
    return false;
  }
}

function saveTasksLocal(tasks) {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.error("Erro ao salvar tarefas:", error);
    if (error.name === "QuotaExceededError") {
      alert("⚠️ Espaço de armazenamento insuficiente! Por favor, exporte um backup e limpe dados antigos.");
    }
    return false;
  }
}

export function useDoctors() {
  const [doctors, setDoctors] = useState(() => loadLocal());
  const [tasks, setTasks] = useState(() => loadTasksLocal());
  const [loading, setLoading] = useState(isSupabaseConfigured);

  // Carregar dados do Supabase na inicialização
  useEffect(() => {
    async function loadData() {
      if (!isSupabaseConfigured) {
        setLoading(false);
        return;
      }

      try {
        // Carregar médicos
        const { data: doctorsData, error: doctorsError } = await supabase
          .from('doctors')
          .select('*')
          .order('created_at', { ascending: false });

        if (doctorsError) throw doctorsError;

        // Carregar tarefas
        const { data: tasksData, error: tasksError } = await supabase
          .from('tasks')
          .select('*')
          .order('created_at', { ascending: false });

        if (tasksError) throw tasksError;

        if (doctorsData && doctorsData.length > 0) {
          setDoctors(doctorsData);
        }
        if (tasksData && tasksData.length > 0) {
          setTasks(tasksData);
        }
      } catch (error) {
        console.error("Erro ao carregar dados do Supabase:", error);
        // Continua com dados locais se houver erro
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Salvar médicos
  useEffect(() => {
    if (loading) return;

    async function saveData() {
      if (!isSupabaseConfigured) {
        saveLocal(doctors);
        return;
      }

      try {
        // Deletar todos e inserir novos
        const { error: deleteError } = await supabase
          .from('doctors')
          .delete()
          .neq('id', 0);

        if (deleteError && deleteError.code !== 'PGRST116') throw deleteError; // Ignora se tabela vazia

        if (doctors.length > 0) {
          const { error: insertError } = await supabase
            .from('doctors')
            .insert(doctors);

          if (insertError) throw insertError;
        }
        
        // Também salva localmente como backup
        saveLocal(doctors);
      } catch (error) {
        console.error("Erro ao salvar médicos no Supabase:", error);
        saveLocal(doctors); // Fallback para localStorage
      }
    }

    saveData();
  }, [doctors, loading]);

  // Salvar tarefas
  useEffect(() => {
    if (loading) return;

    async function saveTasksData() {
      if (!isSupabaseConfigured) {
        saveTasksLocal(tasks);
        return;
      }

      try {
        const { error: deleteError } = await supabase
          .from('tasks')
          .delete()
          .neq('id', 0);

        if (deleteError && deleteError.code !== 'PGRST116') throw deleteError;

        if (tasks.length > 0) {
          const { error: insertError } = await supabase
            .from('tasks')
            .insert(tasks);

          if (insertError) throw insertError;
        }
        
        saveTasksLocal(tasks);
      } catch (error) {
        console.error("Erro ao salvar tarefas no Supabase:", error);
        saveTasksLocal(tasks);
      }
    }

    saveTasksData();
  }, [tasks, loading]);

  function addDoctor(doctor) {
    const newDoctor = { 
      ...doctor, 
      id: Date.now(),
      contacts: doctor.contacts || [],
      tags: doctor.tags || [],
      ideas: doctor.ideas || [],
      created_at: new Date().toISOString(),
      createdAt: new Date().toISOString() // Mantém compatibilidade
    };
    setDoctors(prev => [newDoctor, ...prev]);
  }

  function updateDoctor(id, data) {
    const numId = typeof id === 'string' ? Number(id) : id;
    setDoctors(prev =>
      prev.map(d => (d.id === numId ? { ...d, ...data } : d))
    );
  }

  function deleteDoctor(id) {
    const numId = typeof id === 'string' ? Number(id) : id;
    setDoctors(prev => prev.filter(d => d.id !== numId));
    // Remove tasks associated with this doctor
    setTasks(prev => prev.filter(t => t.doctorId !== numId));
  }

  const getDoctor = useCallback((id) => {
    const numId = typeof id === 'string' ? Number(id) : id;
    return doctors.find(d => d.id === numId) || null;
  }, [doctors]);

  // Contact history functions
  function addContact(doctorId, contact) {
    const numId = typeof doctorId === 'string' ? Number(doctorId) : doctorId;
    const newContact = {
      id: Date.now(),
      ...contact,
      date: contact.date || new Date().toISOString()
    };
    
    setDoctors(prev =>
      prev.map(d => {
        if (d.id === numId) {
          const updatedContacts = [newContact, ...(d.contacts || [])];
          const lastContact = newContact.date;
          const newStatus = contact.newStatus || d.status;
          return {
            ...d,
            contacts: updatedContacts,
            lastContact,
            status: newStatus
          };
        }
        return d;
      })
    );
  }

  // Task functions
  function addTask(task) {
    const newTask = {
      id: Date.now(),
      ...task,
      completed: false,
      created_at: new Date().toISOString(),
      createdAt: new Date().toISOString() // Mantém compatibilidade
    };
    setTasks(prev => [newTask, ...prev]);
  }

  function updateTask(taskId, data) {
    const numId = typeof taskId === 'string' ? Number(taskId) : taskId;
    setTasks(prev =>
      prev.map(t => (t.id === numId ? { ...t, ...data } : t))
    );
  }

  function deleteTask(taskId) {
    const numId = typeof taskId === 'string' ? Number(taskId) : taskId;
    setTasks(prev => prev.filter(t => t.id !== numId));
  }

  function completeTask(taskId) {
    updateTask(taskId, { 
      completed: true, 
      completed_at: new Date().toISOString(),
      completedAt: new Date().toISOString() // Mantém compatibilidade
    });
  }

  function getDoctorTasks(doctorId) {
    const numId = typeof doctorId === 'string' ? Number(doctorId) : doctorId;
    return tasks.filter(t => t.doctorId === numId && !t.completed);
  }

  function getAllPendingTasks() {
    return tasks.filter(t => !t.completed);
  }

  // Idea functions
  function addIdea(doctorId, idea) {
    const numId = typeof doctorId === 'string' ? Number(doctorId) : doctorId;
    const newIdea = {
      id: Date.now(),
      text: idea.text,
      date: idea.date || new Date().toISOString(),
      context: idea.context || ""
    };
    setDoctors(prev =>
      prev.map(d =>
        d.id === numId
          ? { ...d, ideas: [newIdea, ...(d.ideas || [])] }
          : d
      )
    );
  }

  function updateIdea(doctorId, ideaId, data) {
    const numDoctorId = typeof doctorId === 'string' ? Number(doctorId) : doctorId;
    const numIdeaId = typeof ideaId === 'string' ? Number(ideaId) : ideaId;
    setDoctors(prev =>
      prev.map(d => {
        if (d.id !== numDoctorId) return d;
        const updatedIdeas = (d.ideas || []).map(idea =>
          idea.id === numIdeaId ? { ...idea, ...data } : idea
        );
        return { ...d, ideas: updatedIdeas };
      })
    );
  }

  function deleteIdea(doctorId, ideaId) {
    const numDoctorId = typeof doctorId === 'string' ? Number(doctorId) : doctorId;
    const numIdeaId = typeof ideaId === 'string' ? Number(ideaId) : ideaId;
    setDoctors(prev =>
      prev.map(d => {
        if (d.id !== numDoctorId) return d;
        const filtered = (d.ideas || []).filter(idea => idea.id !== numIdeaId);
        return { ...d, ideas: filtered };
      })
    );
  }

  return {
    doctors,
    tasks,
    loading,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    getDoctor,
    addContact,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    getDoctorTasks,
    getAllPendingTasks,
    addIdea,
    updateIdea,
    deleteIdea,
    isUsingSupabase: isSupabaseConfigured,
  };
}
