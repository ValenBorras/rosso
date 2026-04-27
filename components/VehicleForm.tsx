"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Vehicle } from "@/lib/types";

interface VehicleFormProps {
  initial?: Partial<Vehicle>;
  onSubmit: (formData: FormData) => Promise<{ error?: string }>;
  submitLabel: string;
}

export default function VehicleForm({ initial, onSubmit, submitLabel }: VehicleFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [previews, setPreviews] = useState<string[]>(initial?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of files) {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        if (!res.ok) throw new Error("Error al subir imagen");
        const data = await res.json();
        uploaded.push(data.url);
      }
      setPreviews((prev) => [...prev, ...uploaded]);
    } catch {
      setError("Error al subir imágenes. Intentá de nuevo.");
    } finally {
      setUploading(false);
    }
  }

  function removeImage(index: number) {
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    // Inject uploaded image URLs
    fd.delete("images");
    previews.forEach((url) => fd.append("images", url));
    try {
      const result = await onSubmit(fd);
      if (result?.error) {
        setError(result.error);
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Ocurrió un error inesperado.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Type */}
        <div>
          <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
            Tipo *
          </label>
          <select
            name="type"
            defaultValue={initial?.type ?? "auto"}
            required
            className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#cc0000] transition-colors"
          >
            <option value="auto">Automóvil</option>
            <option value="moto">Motocicleta</option>
          </select>
        </div>

        {/* Condition */}
        <div>
          <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
            Condición *
          </label>
          <select
            name="condition"
            defaultValue={initial?.condition ?? "usado"}
            required
            className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#cc0000] transition-colors"
          >
            <option value="usado">Usado</option>
            <option value="0km">0 km</option>
          </select>
        </div>

        {/* Brand */}
        <div>
          <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
            Marca *
          </label>
          <input
            type="text"
            name="brand"
            defaultValue={initial?.brand ?? ""}
            required
            placeholder="Toyota, Ford, Honda..."
            className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white rounded-xl px-4 py-3 placeholder-[#444] focus:outline-none focus:border-[#cc0000] transition-colors"
          />
        </div>

        {/* Model */}
        <div>
          <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
            Modelo *
          </label>
          <input
            type="text"
            name="model"
            defaultValue={initial?.model ?? ""}
            required
            placeholder="Corolla, Ranger, CB 300..."
            className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white rounded-xl px-4 py-3 placeholder-[#444] focus:outline-none focus:border-[#cc0000] transition-colors"
          />
        </div>

        {/* Year */}
        <div>
          <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
            Año *
          </label>
          <input
            type="number"
            name="year"
            defaultValue={initial?.year ?? new Date().getFullYear()}
            required
            min={1990}
            max={2030}
            className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#cc0000] transition-colors"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
            Precio (ARS) *
          </label>
          <input
            type="number"
            name="price"
            defaultValue={initial?.price ?? ""}
            required
            min={0}
            placeholder="15000000"
            className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white rounded-xl px-4 py-3 placeholder-[#444] focus:outline-none focus:border-[#cc0000] transition-colors"
          />
        </div>

        {/* Mileage */}
        <div>
          <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
            Kilometraje
          </label>
          <input
            type="number"
            name="mileage"
            defaultValue={initial?.mileage ?? 0}
            min={0}
            placeholder="0"
            className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white rounded-xl px-4 py-3 placeholder-[#444] focus:outline-none focus:border-[#cc0000] transition-colors"
          />
        </div>

        {/* Color */}
        <div>
          <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
            Color
          </label>
          <input
            type="text"
            name="color"
            defaultValue={initial?.color ?? ""}
            placeholder="Blanco, Negro, Rojo..."
            className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white rounded-xl px-4 py-3 placeholder-[#444] focus:outline-none focus:border-[#cc0000] transition-colors"
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
          Descripción *
        </label>
        <textarea
          name="description"
          defaultValue={initial?.description ?? ""}
          required
          rows={4}
          placeholder="Describí el vehículo: equipamiento, estado, extras..."
          className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white rounded-xl px-4 py-3 placeholder-[#444] focus:outline-none focus:border-[#cc0000] transition-colors resize-none"
        />
      </div>

      {/* Featured */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="featured"
          name="featured"
          defaultChecked={initial?.featured ?? false}
          className="w-4 h-4 accent-[#cc0000]"
        />
        <label htmlFor="featured" className="text-sm text-[#888]">
          Marcar como destacado (aparece en la página principal)
        </label>
      </div>

      {/* Image upload */}
      <div>
        <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
          Fotos
        </label>

        <div
          className="border-2 border-dashed border-[#2a2a2a] hover:border-[#cc0000] rounded-xl p-8 text-center cursor-pointer transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
          {uploading ? (
            <div className="flex flex-col items-center gap-2 text-[#888]">
              <div className="w-6 h-6 border-2 border-[#cc0000] border-t-transparent rounded-full animate-spin" />
              <span className="text-sm">Subiendo imágenes...</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-[#555]">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
              </svg>
              <p className="text-sm">
                <span className="text-[#cc0000]">Hacé clic</span> para subir fotos
              </p>
              <p className="text-xs">JPG, PNG, WEBP (múltiples)</p>
            </div>
          )}
        </div>

        {/* Previews */}
        {previews.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-3">
            {previews.map((url, i) => (
              <div key={i} className="relative w-24 h-20 rounded-lg overflow-hidden border border-[#2a2a2a] group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={`preview ${i}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 sm:flex-none px-6 py-3 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white font-semibold rounded-xl text-sm border border-[#2a2a2a] transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading || uploading}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#cc0000] hover:bg-[#e60000] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl text-sm transition-colors"
        >
          {loading && (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          )}
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
