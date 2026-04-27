"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useState } from "react";

interface VehicleFiltersProps {
  brands: string[];
  totalCount: number;
}

export default function VehicleFilters({ brands, totalCount }: VehicleFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isOpen, setIsOpen] = useState(false);

  const get = (key: string) => searchParams.get(key) ?? "";

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  const clearAll = () => {
    router.push(pathname);
  };

  const hasFilters = searchParams.toString() !== "";

  const activeFiltersCount = Array.from(searchParams.keys()).length;

  return (
    <div className="bg-[#141414] rounded-xl border border-[#2a2a2a]">
      {/* Header */}
      <button
        className="w-full flex items-center justify-between p-4 lg:cursor-default"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-[#cc0000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
          </svg>
          <span className="font-semibold text-white">
            Filtros
            {activeFiltersCount > 0 && (
              <span className="ml-2 px-1.5 py-0.5 text-xs bg-[#cc0000] text-white rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </span>
          <span className="text-sm text-[#555] hidden lg:inline">
            — {totalCount} resultado{totalCount !== 1 ? "s" : ""}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {hasFilters && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                clearAll();
              }}
              className="text-xs text-[#cc0000] hover:text-[#e60000] transition-colors hidden lg:inline"
            >
              Limpiar filtros
            </button>
          )}
          <svg
            className={`w-4 h-4 text-[#888] transition-transform lg:hidden ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Filters body */}
      <div className={`${isOpen ? "block" : "hidden"} lg:block border-t border-[#2a2a2a]`}>
        <div className="p-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
          {/* Type */}
          <div>
            <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
              Tipo
            </label>
            <div className="flex gap-2 flex-wrap">
              {[
                { value: "", label: "Todos" },
                { value: "auto", label: "Autos" },
                { value: "moto", label: "Motos" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => updateFilter("type", opt.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                    get("type") === opt.value
                      ? "bg-[#cc0000] border-[#cc0000] text-white"
                      : "border-[#2a2a2a] text-[#888] hover:border-[#cc0000] hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Condition */}
          <div>
            <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
              Condición
            </label>
            <div className="flex gap-2 flex-wrap">
              {[
                { value: "", label: "Todos" },
                { value: "0km", label: "0 km" },
                { value: "usado", label: "Usado" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => updateFilter("condition", opt.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                    get("condition") === opt.value
                      ? "bg-[#cc0000] border-[#cc0000] text-white"
                      : "border-[#2a2a2a] text-[#888] hover:border-[#cc0000] hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div>
            <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
              Marca
            </label>
            <select
              value={get("brand")}
              onChange={(e) => updateFilter("brand", e.target.value)}
              className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-[#cc0000] transition-colors"
            >
              <option value="">Todas las marcas</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Model search */}
          <div>
            <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
              Modelo
            </label>
            <input
              type="text"
              value={get("model")}
              onChange={(e) => updateFilter("model", e.target.value)}
              placeholder="Buscar modelo..."
              className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2 placeholder-[#555] focus:outline-none focus:border-[#cc0000] transition-colors"
            />
          </div>

          {/* Min price */}
          <div>
            <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
              Precio mínimo (ARS)
            </label>
            <input
              type="number"
              value={get("minPrice")}
              onChange={(e) => updateFilter("minPrice", e.target.value)}
              placeholder="0"
              min={0}
              className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2 placeholder-[#555] focus:outline-none focus:border-[#cc0000] transition-colors"
            />
          </div>

          {/* Max price */}
          <div>
            <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
              Precio máximo (ARS)
            </label>
            <input
              type="number"
              value={get("maxPrice")}
              onChange={(e) => updateFilter("maxPrice", e.target.value)}
              placeholder="Sin límite"
              min={0}
              className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2 placeholder-[#555] focus:outline-none focus:border-[#cc0000] transition-colors"
            />
          </div>

          {/* Year range */}
          <div>
            <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
              Año desde
            </label>
            <input
              type="number"
              value={get("minYear")}
              onChange={(e) => updateFilter("minYear", e.target.value)}
              placeholder="2000"
              min={1990}
              max={2026}
              className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2 placeholder-[#555] focus:outline-none focus:border-[#cc0000] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#888] uppercase tracking-wider mb-2">
              Año hasta
            </label>
            <input
              type="number"
              value={get("maxYear")}
              onChange={(e) => updateFilter("maxYear", e.target.value)}
              placeholder="2026"
              min={1990}
              max={2026}
              className="w-full bg-[#1c1c1c] border border-[#2a2a2a] text-white text-sm rounded-lg px-3 py-2 placeholder-[#555] focus:outline-none focus:border-[#cc0000] transition-colors"
            />
          </div>
        </div>

        {/* Mobile: clear + count */}
        <div className="px-4 pb-4 flex items-center justify-between lg:hidden">
          <span className="text-sm text-[#555]">{totalCount} resultado{totalCount !== 1 ? "s" : ""}</span>
          {hasFilters && (
            <button
              onClick={clearAll}
              className="text-xs text-[#cc0000] hover:text-[#e60000] transition-colors"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
