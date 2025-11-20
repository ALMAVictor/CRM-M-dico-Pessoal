import React from "react";
import { useDoctors } from "../hooks/useDoctors";

export default function SyncStatus() {
  const { isUsingSupabase, loading } = useDoctors();

  if (loading) {
    return (
      <div className="flex items-center gap-1 text-xs text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-3 py-1">
        <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
        <span>Sincronizando...</span>
      </div>
    );
  }

  if (isUsingSupabase) {
    return (
      <div className="flex items-center gap-1 text-xs text-green-700 bg-green-50 border border-green-100 rounded-full px-3 py-1">
        <span className="w-2 h-2 bg-green-400 rounded-full" />
        <span>Nuvem ativa</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-full px-3 py-1">
      <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
      <span>Somente local · lembre do backup</span>
    </div>
  );
}

