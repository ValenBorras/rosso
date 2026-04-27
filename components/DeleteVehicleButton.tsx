"use client";

import { useTransition } from "react";

interface DeleteVehicleButtonProps {
  id: string;
  name: string;
  deleteAction: () => Promise<void>;
}

export default function DeleteVehicleButton({ id, name, deleteAction }: DeleteVehicleButtonProps) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm(`¿Seguro que querés eliminar ${name}?`)) return;
    startTransition(() => deleteAction());
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="p-1.5 text-[#888] hover:text-red-500 transition-colors disabled:opacity-40"
      title="Eliminar"
    >
      {pending ? (
        <div className="w-4 h-4 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin" />
      ) : (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
        </svg>
      )}
    </button>
  );
}
