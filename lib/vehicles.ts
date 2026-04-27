import fs from "fs";
import path from "path";
import { Vehicle, VehicleFilters } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "vehicles.json");

export function readVehicles(): Vehicle[] {
  try {
    const content = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(content) as Vehicle[];
  } catch {
    return [];
  }
}

export function writeVehicles(vehicles: Vehicle[]): void {
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(vehicles, null, 2), "utf-8");
}

export function getVehicleById(id: string): Vehicle | undefined {
  const vehicles = readVehicles();
  return vehicles.find((v) => v.id === id);
}

export function createVehicle(data: Omit<Vehicle, "id" | "createdAt">): Vehicle {
  const vehicles = readVehicles();
  const vehicle: Vehicle = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  vehicles.unshift(vehicle);
  writeVehicles(vehicles);
  return vehicle;
}

export function updateVehicle(id: string, data: Partial<Omit<Vehicle, "id" | "createdAt">>): Vehicle | null {
  const vehicles = readVehicles();
  const index = vehicles.findIndex((v) => v.id === id);
  if (index === -1) return null;
  vehicles[index] = { ...vehicles[index], ...data };
  writeVehicles(vehicles);
  return vehicles[index];
}

export function deleteVehicle(id: string): boolean {
  const vehicles = readVehicles();
  const index = vehicles.findIndex((v) => v.id === id);
  if (index === -1) return false;
  vehicles.splice(index, 1);
  writeVehicles(vehicles);
  return true;
}

export function filterVehicles(filters: VehicleFilters): Vehicle[] {
  let vehicles = readVehicles();

  if (filters.type) {
    vehicles = vehicles.filter((v) => v.type === filters.type);
  }
  if (filters.condition) {
    vehicles = vehicles.filter((v) => v.condition === filters.condition);
  }
  if (filters.brand) {
    vehicles = vehicles.filter((v) =>
      v.brand.toLowerCase().includes(filters.brand!.toLowerCase())
    );
  }
  if (filters.model) {
    vehicles = vehicles.filter((v) =>
      v.model.toLowerCase().includes(filters.model!.toLowerCase())
    );
  }
  if (filters.minPrice !== undefined) {
    vehicles = vehicles.filter((v) => v.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    vehicles = vehicles.filter((v) => v.price <= filters.maxPrice!);
  }
  if (filters.minYear !== undefined) {
    vehicles = vehicles.filter((v) => v.year >= filters.minYear!);
  }
  if (filters.maxYear !== undefined) {
    vehicles = vehicles.filter((v) => v.year <= filters.maxYear!);
  }

  return vehicles;
}

export function getFeaturedVehicles(limit = 6): Vehicle[] {
  const vehicles = readVehicles();
  const featured = vehicles.filter((v) => v.featured);
  return featured.length >= limit ? featured.slice(0, limit) : vehicles.slice(0, limit);
}

export function getUniqueBrands(): string[] {
  const vehicles = readVehicles();
  return [...new Set(vehicles.map((v) => v.brand))].sort();
}
