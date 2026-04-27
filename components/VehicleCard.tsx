import Link from "next/link";
import Image from "next/image";
import { Vehicle } from "@/lib/types";

function formatPrice(price: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}

function formatMileage(km: number) {
  if (km === 0) return "0 km";
  return `${new Intl.NumberFormat("es-AR").format(km)} km`;
}

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const hasImage = vehicle.images.length > 0;

  return (
    <Link
      href={`/catalogo/${vehicle.id}`}
      className="group block bg-[#141414] rounded-xl overflow-hidden border border-[#2a2a2a] hover:border-[#cc0000]/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(204,0,0,0.15)]"
    >
      {/* Image */}
      <div className="relative aspect-16/10 bg-[#1c1c1c] overflow-hidden">
        {hasImage ? (
          <Image
            src={vehicle.images[0]}
            alt={`${vehicle.brand} ${vehicle.model}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <svg className="w-16 h-16 text-[#2a2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span
            className={`px-2.5 py-1 text-xs font-bold rounded-full uppercase tracking-wide ${
              vehicle.condition === "0km"
                ? "bg-[#cc0000] text-white"
                : "bg-[#1c1c1c]/90 text-[#888] border border-[#2a2a2a]"
            }`}
          >
            {vehicle.condition === "0km" ? "0 km" : "Usado"}
          </span>
          <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-[#1c1c1c]/90 text-[#888] border border-[#2a2a2a] uppercase tracking-wide">
            {vehicle.type === "auto" ? "Auto" : "Moto"}
          </span>
        </div>

        {/* Image count */}
        {vehicle.images.length > 1 && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 text-xs text-white">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            {vehicle.images.length}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-white leading-tight group-hover:text-[#cc0000] transition-colors">
          {vehicle.brand} {vehicle.model}
        </h3>
        <p className="text-sm text-[#888] mt-1">
          {vehicle.year} · {formatMileage(vehicle.mileage)} · {vehicle.color}
        </p>
        <p className="text-xs text-[#555] mt-2 line-clamp-2">{vehicle.description}</p>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-xs text-[#888] uppercase tracking-wide">Precio</p>
            <p className="text-xl font-bold text-[#cc0000]">{formatPrice(vehicle.price)}</p>
          </div>
          <span className="flex items-center gap-1 text-xs font-medium text-[#cc0000] group-hover:gap-2 transition-all">
            Ver más
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
