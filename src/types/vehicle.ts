
export type FuelCategory =
  | "Petrol"
  | "Diesel"
  | "Hybrid"
  | "Plug-in Hybrid"
  | "Electric";

export type BodyType =
  | "Hatchback"
  | "Sedan"
  | "SUV"
  | "Crossover"
  | "MPV"
  | "Pickup"
  | "Van"
  | "Coupe"
  | "Other";

export interface Vehicle {
  name: string;
  price: number;
  fuelAvg: number;
  horsepower: number;
  torque: number;
  topSpeed: number;
  acceleration: number;
  safety: number;
  fuelCategory: FuelCategory;
  bodyType: BodyType;
  imageUrl?: string;
  model3dUrl?: string;
}
