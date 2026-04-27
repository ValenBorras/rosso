export type VehicleType = "auto" | "moto";
export type VehicleCondition = "usado" | "0km";

export interface Vehicle {
  id: string;
  type: VehicleType;
  condition: VehicleCondition;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  color: string;
  description: string;
  images: string[];
  featured: boolean;
  createdAt: string;
}

export interface VehicleFilters {
  type?: VehicleType;
  condition?: VehicleCondition;
  brand?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
}
