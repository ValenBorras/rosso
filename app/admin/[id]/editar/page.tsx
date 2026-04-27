import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { getVehicleById, updateVehicle } from "@/lib/vehicles";
import VehicleForm from "@/components/VehicleForm";
import { VehicleType, VehicleCondition } from "@/lib/types";

interface EditVehiclePageProps {
  params: Promise<{ id: string }>;
}

export const metadata = {
  title: "Editar vehículo | Admin",
};

export default async function EditVehiclePage({ params }: EditVehiclePageProps) {
  const { id } = await params;
  const vehicle = getVehicleById(id);

  if (!vehicle) notFound();

  async function updateVehicleAction(formData: FormData): Promise<{ error?: string }> {
    "use server";
    try {
      const type = formData.get("type") as VehicleType;
      const condition = formData.get("condition") as VehicleCondition;
      const brand = (formData.get("brand") as string).trim();
      const model = (formData.get("model") as string).trim();
      const year = parseInt(formData.get("year") as string, 10);
      const price = parseFloat(formData.get("price") as string);
      const mileage = parseInt(formData.get("mileage") as string, 10) || 0;
      const color = (formData.get("color") as string).trim();
      const description = (formData.get("description") as string).trim();
      const featured = formData.get("featured") === "on";
      const images = formData.getAll("images") as string[];

      if (!brand || !model || !type || !condition) {
        return { error: "Completá todos los campos requeridos." };
      }

      const result = updateVehicle(id, { type, condition, brand, model, year, price, mileage, color, description, images, featured });
      if (!result) return { error: "Vehículo no encontrado." };

      revalidatePath("/admin");
      revalidatePath("/catalogo");
      revalidatePath(`/catalogo/${id}`);
      revalidatePath("/");
    } catch {
      return { error: "Error al actualizar el vehículo." };
    }
    redirect("/admin");
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="bg-[#0d0d0d] border-b border-[#2a2a2a] py-6">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4">
          <Link
            href="/admin"
            className="p-2 text-[#888] hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
          </Link>
          <div>
            <p className="text-xs font-bold text-[#cc0000] uppercase tracking-widest mb-0.5">Admin</p>
            <h1 className="text-2xl font-black text-white">
              Editar: {vehicle.brand} {vehicle.model}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-[#141414] rounded-2xl border border-[#2a2a2a] p-6">
          <VehicleForm
            initial={vehicle}
            onSubmit={updateVehicleAction}
            submitLabel="Guardar cambios"
          />
        </div>
      </div>
    </div>
  );
}
