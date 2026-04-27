import { Suspense } from "react";
import { filterVehicles, getUniqueBrands } from "@/lib/vehicles";
import { VehicleFilters as VFilters } from "@/lib/types";
import VehicleCard from "@/components/VehicleCard";
import VehicleFiltersPanel from "@/components/VehicleFilters";

interface SearchParams {
  type?: string;
  condition?: string;
  brand?: string;
  model?: string;
  minPrice?: string;
  maxPrice?: string;
  minYear?: string;
  maxYear?: string;
}

interface CatalogPageProps {
  searchParams: Promise<SearchParams>;
}

export const metadata = {
  title: "Catálogo | Rosso Automotores",
  description: "Explorá nuestro catálogo completo de autos usados, 0km y motos en Corrientes.",
};

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;

  const filters: VFilters = {
    type: (params.type as VFilters["type"]) || undefined,
    condition: (params.condition as VFilters["condition"]) || undefined,
    brand: params.brand || undefined,
    model: params.model || undefined,
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    minYear: params.minYear ? Number(params.minYear) : undefined,
    maxYear: params.maxYear ? Number(params.maxYear) : undefined,
  };

  const vehicles = filterVehicles(filters);
  const brands = getUniqueBrands();

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="bg-[#0d0d0d] border-b border-[#2a2a2a] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold text-[#cc0000] uppercase tracking-widest mb-2">
            Nuestros vehículos
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Catálogo</h1>
          <p className="mt-2 text-[#888]">
            Encontrá el vehículo perfecto entre nuestra selección de autos y motos.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar filters */}
          <aside className="lg:w-72 shrink-0">
            <Suspense fallback={null}>
              <VehicleFiltersPanel brands={brands} totalCount={vehicles.length} />
            </Suspense>
          </aside>

          {/* Vehicle grid */}
          <div className="flex-1 min-w-0">
            {vehicles.length > 0 ? (
              <>
                <p className="text-sm text-[#888] mb-5">
                  {vehicles.length} vehículo{vehicles.length !== 1 ? "s" : ""} encontrado{vehicles.length !== 1 ? "s" : ""}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {vehicles.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <svg className="w-16 h-16 text-[#2a2a2a] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
                <p className="text-lg font-semibold text-white mb-2">Sin resultados</p>
                <p className="text-[#888] text-sm mb-6 max-w-xs">
                  No encontramos vehículos con esos filtros. Intentá con otros criterios de búsqueda.
                </p>
                <a
                  href="/catalogo"
                  className="px-5 py-2.5 text-sm font-semibold bg-[#cc0000] hover:bg-[#e60000] text-white rounded-full transition-colors"
                >
                  Ver todos los vehículos
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
