import Link from "next/link";
import { readVehicles, deleteVehicle } from "@/lib/vehicles";
import { revalidatePath } from "next/cache";
import DeleteVehicleButton from "@/components/DeleteVehicleButton";

function formatPrice(price: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}

export const metadata = {
  title: "Panel de Administración | Rosso Automotores",
};

export default function AdminPage() {
  const vehicles = readVehicles();

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Admin Header */}
      <div className="bg-[#0d0d0d] border-b border-[#2a2a2a] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#cc0000] uppercase tracking-widest mb-1">
              Panel de administración
            </p>
            <h1 className="text-2xl font-black text-white">Rosso Automotores</h1>
          </div>
          <Link
            href="/admin/nuevo"
            className="flex items-center gap-2 px-5 py-2.5 bg-[#cc0000] hover:bg-[#e60000] text-white font-semibold rounded-full text-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Publicar vehículo
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total vehículos", value: vehicles.length },
            { label: "Autos", value: vehicles.filter((v) => v.type === "auto").length },
            { label: "Motos", value: vehicles.filter((v) => v.type === "moto").length },
            { label: "0 km", value: vehicles.filter((v) => v.condition === "0km").length },
          ].map((stat) => (
            <div key={stat.label} className="p-5 bg-[#141414] rounded-xl border border-[#2a2a2a] text-center">
              <p className="text-3xl font-black text-white">{stat.value}</p>
              <p className="text-xs text-[#888] mt-1 uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Vehicles table */}
        <div className="bg-[#141414] rounded-xl border border-[#2a2a2a] overflow-hidden">
          <div className="p-5 border-b border-[#2a2a2a] flex items-center justify-between">
            <h2 className="font-bold text-white">Vehículos publicados</h2>
            <span className="text-sm text-[#888]">{vehicles.length} en total</span>
          </div>

          {vehicles.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-[#555] mb-4">No hay vehículos publicados todavía.</p>
              <Link
                href="/admin/nuevo"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#cc0000] hover:bg-[#e60000] text-white font-semibold rounded-full text-sm transition-colors"
              >
                Publicar el primero
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#2a2a2a]">
                    {["Vehículo", "Tipo", "Condición", "Año", "Precio", "Destacado", "Acciones"].map((h) => (
                      <th
                        key={h}
                        className="text-left px-5 py-3 text-xs font-semibold text-[#555] uppercase tracking-wider"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {vehicles.map((vehicle) => (
                    <tr
                      key={vehicle.id}
                      className="border-b border-[#2a2a2a] last:border-0 hover:bg-[#1c1c1c] transition-colors"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-white">
                          {vehicle.brand} {vehicle.model}
                        </p>
                        <p className="text-xs text-[#888] mt-0.5">{vehicle.color}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2 py-0.5 text-xs rounded-full bg-[#1c1c1c] border border-[#2a2a2a] text-[#888] capitalize">
                          {vehicle.type === "auto" ? "Auto" : "Moto"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                            vehicle.condition === "0km"
                              ? "bg-[#cc0000]/20 text-[#ff4444]"
                              : "bg-[#1c1c1c] text-[#888] border border-[#2a2a2a]"
                          }`}
                        >
                          {vehicle.condition === "0km" ? "0 km" : "Usado"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[#888]">{vehicle.year}</td>
                      <td className="px-5 py-4 font-semibold text-[#cc0000]">
                        {formatPrice(vehicle.price)}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-lg ${vehicle.featured ? "text-yellow-400" : "text-[#333]"}`}>
                          ★
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/catalogo/${vehicle.id}`}
                            className="p-1.5 text-[#888] hover:text-white transition-colors"
                            title="Ver"
                            target="_blank"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.964-7.178Z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            </svg>
                          </Link>
                          <Link
                            href={`/admin/${vehicle.id}/editar`}
                            className="p-1.5 text-[#888] hover:text-[#cc0000] transition-colors"
                            title="Editar"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125" />
                            </svg>
                          </Link>
                          <DeleteVehicleButton
                            id={vehicle.id}
                            name={`${vehicle.brand} ${vehicle.model}`}
                            deleteAction={async () => {
                              "use server";
                              deleteVehicle(vehicle.id);
                              revalidatePath("/admin");
                              revalidatePath("/catalogo");
                              revalidatePath("/");
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

