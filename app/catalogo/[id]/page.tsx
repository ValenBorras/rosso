import { notFound } from "next/navigation";
import Link from "next/link";
import { getVehicleById } from "@/lib/vehicles";
import ImageGallery from "@/components/ImageGallery";

interface VehicleDetailPageProps {
  params: Promise<{ id: string }>;
}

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

export async function generateMetadata({ params }: VehicleDetailPageProps) {
  const { id } = await params;
  const vehicle = getVehicleById(id);
  if (!vehicle) return { title: "Vehículo no encontrado" };
  return {
    title: `${vehicle.brand} ${vehicle.model} ${vehicle.year} | Rosso Automotores`,
    description: vehicle.description,
  };
}

export default async function VehicleDetailPage({ params }: VehicleDetailPageProps) {
  const { id } = await params;
  const vehicle = getVehicleById(id);

  if (!vehicle) notFound();

  const whatsappMsg = encodeURIComponent(
    `Hola, estoy interesado en el ${vehicle.brand} ${vehicle.model} ${vehicle.year} (${formatPrice(vehicle.price)}). ¿Está disponible?`
  );

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-[#0d0d0d] border-b border-[#2a2a2a] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-[#888]">
            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
            <Link href="/catalogo" className="hover:text-white transition-colors">Catálogo</Link>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
            <span className="text-white">{vehicle.brand} {vehicle.model}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Gallery */}
          <div>
            <ImageGallery images={vehicle.images} alt={`${vehicle.brand} ${vehicle.model}`} />
          </div>

          {/* Details */}
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`px-2.5 py-1 text-xs font-bold rounded-full uppercase tracking-wide ${
                    vehicle.condition === "0km"
                      ? "bg-[#cc0000] text-white"
                      : "bg-[#1c1c1c] text-[#888] border border-[#2a2a2a]"
                  }`}
                >
                  {vehicle.condition === "0km" ? "0 km" : "Usado"}
                </span>
                <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-[#1c1c1c] text-[#888] border border-[#2a2a2a] uppercase tracking-wide">
                  {vehicle.type === "auto" ? "Auto" : "Moto"}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                {vehicle.brand} {vehicle.model}
              </h1>
              <p className="text-[#888] mt-1 text-lg">{vehicle.year}</p>
            </div>

            {/* Price */}
            <div className="p-5 bg-[#141414] rounded-xl border border-[#2a2a2a]">
              <p className="text-xs text-[#888] uppercase tracking-wide mb-1">Precio</p>
              <p className="text-4xl font-black text-[#cc0000]">{formatPrice(vehicle.price)}</p>
            </div>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Año", value: vehicle.year.toString() },
                { label: "Kilometraje", value: formatMileage(vehicle.mileage) },
                { label: "Color", value: vehicle.color },
                { label: "Tipo", value: vehicle.type === "auto" ? "Automóvil" : "Motocicleta" },
              ].map((spec) => (
                <div key={spec.label} className="p-4 bg-[#141414] rounded-xl border border-[#2a2a2a]">
                  <p className="text-xs text-[#888] uppercase tracking-wide mb-1">{spec.label}</p>
                  <p className="text-base font-semibold text-white">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2 className="font-bold text-white mb-3">Descripción</h2>
              <p className="text-[#888] leading-relaxed">{vehicle.description}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/5493794000000?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 bg-[#25D366] hover:bg-[#20bb5a] text-white font-bold rounded-xl text-base transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                Consultar por WhatsApp
              </a>
              <a
                href="tel:+5493794000000"
                className="flex items-center justify-center gap-2 py-4 bg-[#141414] hover:bg-[#1c1c1c] text-white font-bold rounded-xl text-base border border-[#2a2a2a] transition-colors"
              >
                <svg className="w-5 h-5 text-[#cc0000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
                Llamar: +54 9 379 400-0000
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
