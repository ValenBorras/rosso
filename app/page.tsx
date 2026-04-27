import Image from "next/image";
import Link from "next/link";
import VehicleCard from "@/components/VehicleCard";
import { getFeaturedVehicles } from "@/lib/vehicles";

export default async function Home() {
  const featured = await Promise.resolve(getFeaturedVehicles(6));

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#0a0a0a]">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-linear-to-br from-[#cc0000]/10 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(204,0,0,0.15),transparent)]" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#cc0000]/10 border border-[#cc0000]/20 text-[#cc0000] text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-[#cc0000] animate-pulse" />
              Corrientes Capital · Av. Independencia 4463
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-white">
              Tu próximo{" "}
              <span className="text-[#cc0000]">vehículo</span>
              <br />
              te espera aquí.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-[#888] max-w-xl leading-relaxed">
              Autos usados, 0km y motos con la mejor atención en Corrientes.
              Encontrá el vehículo perfecto para vos.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/catalogo"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#cc0000] hover:bg-[#e60000] text-white font-bold rounded-full text-base transition-colors duration-200 shadow-[0_0_30px_rgba(204,0,0,0.3)]"
              >
                Ver catálogo completo
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a
                href="https://wa.me/5493794000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white font-bold rounded-full text-base border border-[#2a2a2a] transition-colors duration-200"
              >
                <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                Consultar por WhatsApp
              </a>
            </div>

            {/* Stats */}
            <div className="mt-16 flex flex-wrap gap-8">
              {[
                { number: "100+", label: "Vehículos disponibles" },
                { number: "10+", label: "Años de experiencia" },
                { number: "1000+", label: "Clientes satisfechos" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-black text-white">{stat.number}</p>
                  <p className="text-sm text-[#888] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-[#444] uppercase tracking-widest">Scroll</span>
          <svg className="w-4 h-4 text-[#cc0000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 9-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ─── QUICK SEARCH ─────────────────────────────────────────── */}
      <section className="bg-[#141414] border-y border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <div className="flex-1 relative w-full">
              <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <Link
                href="/catalogo"
                className="flex items-center w-full bg-[#1c1c1c] border border-[#2a2a2a] text-[#555] pl-10 pr-4 py-3 rounded-xl text-sm hover:border-[#cc0000] transition-colors"
              >
                Buscar por marca o modelo...
              </Link>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Link href="/catalogo?type=auto" className="flex-1 sm:flex-none px-5 py-3 text-sm font-medium bg-[#1c1c1c] hover:bg-[#2a2a2a] text-[#888] hover:text-white border border-[#2a2a2a] rounded-xl transition-colors text-center">
                Autos
              </Link>
              <Link href="/catalogo?type=moto" className="flex-1 sm:flex-none px-5 py-3 text-sm font-medium bg-[#1c1c1c] hover:bg-[#2a2a2a] text-[#888] hover:text-white border border-[#2a2a2a] rounded-xl transition-colors text-center">
                Motos
              </Link>
              <Link href="/catalogo?condition=0km" className="flex-1 sm:flex-none px-5 py-3 text-sm font-medium bg-[#cc0000] hover:bg-[#e60000] text-white rounded-xl transition-colors text-center">
                0 km
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED VEHICLES ────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-bold text-[#cc0000] uppercase tracking-widest mb-2">
                Destacados
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                Vehículos disponibles
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-[#888] hover:text-[#cc0000] transition-colors"
            >
              Ver todos
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-[#555]">
              <p className="text-lg">No hay vehículos disponibles por el momento.</p>
            </div>
          )}

          <div className="mt-10 text-center sm:hidden">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#cc0000] hover:bg-[#e60000] text-white font-semibold rounded-full text-sm transition-colors"
            >
              Ver catálogo completo
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY US ───────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0d0d0d] border-y border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-[#cc0000] uppercase tracking-widest mb-2">
              ¿Por qué elegirnos?
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              La diferencia Rosso
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                  </svg>
                ),
                title: "Garantía de calidad",
                desc: "Todos nuestros vehículos pasan por un riguroso control técnico antes de ser publicados.",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                  </svg>
                ),
                title: "Documentación al día",
                desc: "Gestionamos toda la documentación y transferencia para que no te preocupes por nada.",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
                  </svg>
                ),
                title: "Financiación",
                desc: "Trabajamos con las mejores entidades financieras para que puedas pagar en cuotas.",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
                  </svg>
                ),
                title: "Atención personalizada",
                desc: "Te asesoramos en cada paso para que encuentres el vehículo que mejor se adapte a tus necesidades.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 bg-[#141414] rounded-xl border border-[#2a2a2a] hover:border-[#cc0000]/30 transition-colors group"
              >
                <div className="text-[#cc0000] mb-4 group-hover:scale-110 transition-transform inline-block">
                  {item.icon}
                </div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[#888] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MAP / LOCATION ───────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-xs font-bold text-[#cc0000] uppercase tracking-widest mb-2">
                Dónde estamos
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
                Visitanos en Corrientes Capital
              </h2>
              <div className="flex flex-col gap-4">
                {[
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                      </svg>
                    ),
                    label: "Dirección",
                    value: "Av. Independencia 4463, Corrientes Capital",
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                      </svg>
                    ),
                    label: "Horarios",
                    value: "Lunes a Sábado: 8:00 – 20:00 hs",
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                      </svg>
                    ),
                    label: "Teléfono",
                    value: "+54 9 379 400-0000",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 p-4 bg-[#141414] rounded-xl border border-[#2a2a2a]">
                    <div className="text-[#cc0000] mt-0.5 shrink-0">{item.icon}</div>
                    <div>
                      <p className="text-xs text-[#555] uppercase tracking-wide mb-0.5">{item.label}</p>
                      <p className="text-sm text-white">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <a
                  href="https://wa.me/5493794000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20bb5a] text-white font-semibold rounded-full text-sm transition-colors"
                >
                  Consultar disponibilidad
                </a>
              </div>
            </div>

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden border border-[#2a2a2a] aspect-4/3 bg-[#141414] flex items-center justify-center">
              <iframe
                src="https://maps.google.com/maps?q=Av+Independencia+4463+Corrientes&output=embed&z=15"
                width="100%"
                height="100%"
                loading="lazy"
                title="Ubicación Rosso Automotores"
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────────────── */}
      <section className="py-16 bg-[#cc0000] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,255,255,0.1),transparent)]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            ¿Listo para encontrar tu próximo vehículo?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Explorá nuestro catálogo completo o contactanos directamente y te ayudamos a encontrar lo que buscás.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/catalogo"
              className="px-8 py-3.5 bg-white text-[#cc0000] font-bold rounded-full hover:bg-white/90 transition-colors"
            >
              Ver catálogo
            </Link>
            <a
              href="https://wa.me/5493794000000"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-transparent text-white font-bold rounded-full border-2 border-white/50 hover:border-white hover:bg-white/10 transition-colors"
            >
              Contactar ahora
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
