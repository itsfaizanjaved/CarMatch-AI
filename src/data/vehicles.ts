
import petrolDatabase from "../../DBcars.txt?raw";
import evDatabase from "../../DBcars_EV.txt?raw";
import type {
  FuelCategory,
  BodyType,
  Vehicle,
} from "../types/vehicle";

type DatabaseSource = "petrol-file" | "ev-file";

function inferFuelCategory(
  name: string,
  source: DatabaseSource,
): FuelCategory {
  const normalized = name.toLowerCase();

  if (
    normalized.includes("phev") ||
    normalized.includes("plug-in") ||
    normalized.includes("prius prime")
  ) return "Plug-in Hybrid";

  if (
    normalized.includes("hybrid") ||
    normalized.includes("prius")
  ) return "Hybrid";

  if (
    /\bev\b/.test(normalized) ||
    normalized.includes("electric") ||
    /\btesla\b/.test(normalized) ||
    /\bnissan leaf\b/.test(normalized) ||
    /\brenault zoe\b/.test(normalized) ||
    /\bkia ev6\b/.test(normalized)
  ) return "Electric";

  if (
    normalized.includes("diesel") ||
    /\d+(?:\.\d+)?\s*d\b/.test(normalized)
  ) return "Diesel";

  if (source === "ev-file") return "Electric";

  return "Petrol";
}

function inferBodyType(name: string): BodyType {
  const n = name.toLowerCase();

  if (
    /hilux|revo|ranger|d-max|shark|hunter|u9|pickup/.test(n)
  ) return "Pickup";

  if (
    /karvaan|every|hiace|grand cabin|van/.test(n)
  ) return "Van";

  if (
    /carnival|sorento|santa fe|palisade|br-v|rush|avanza|mpv/.test(n)
  ) return "MPV";

  if (
    /alto|cultus|swift|picanto|wagon r|baleno|celerio|brio|hatchback|binguo/.test(n)
  ) return "Hatchback";

  if (
    /city|civic|corolla|yaris|alsvin|elantra|sonata|accord|camry|prius|eado|sedan/.test(n)
  ) return "Sedan";

  if (
    /cross|hr-v|wr-v|jolion|tucson|sportage|fortuner|land cruiser|prado|haval|suv|tiggo|hs|zs|x7|cs35|cs55|cs75|cs85|dargo|seltos|stonic|kona|santa fe|bj40|atto|sealion|seal\b|model y|model 3|ev6|ioniq|rx8|rx5|t1|v23|v27|g9/.test(n)
  ) return "SUV";

  return "Other";
}

function parseDatabase(
  contents: string,
  source: DatabaseSource,
): Vehicle[] {
  const vehicles: Vehicle[] = [];

  const lines = contents
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/);

  lines.forEach((line, index) => {
    const cleaned = line.trim();
    if (!cleaned) return;

    const fields = cleaned.split("|").map((field) => field.trim());

    if (fields.length !== 8) {
      console.warn(
        `Invalid record: ${source}, line ${index + 1}`,
      );
      return;
    }

    const [
      name,
      priceText,
      fuelAvgText,
      horsepowerText,
      torqueText,
      topSpeedText,
      accelerationText,
      safetyText,
    ] = fields;

    const values = [
      priceText,
      fuelAvgText,
      horsepowerText,
      torqueText,
      topSpeedText,
      accelerationText,
      safetyText,
    ].map(Number);

    if (
      !name ||
      values.some((value) => !Number.isFinite(value)) ||
      values[0] <= 0 ||
      values.slice(1).some((value) => value < 0) ||
      values[6] > 10
    ) {
      console.warn(
        `Invalid numeric data: ${source}, line ${index + 1}`,
      );
      return;
    }

    const [
      price,
      fuelAvg,
      horsepower,
      torque,
      topSpeed,
      acceleration,
      safety,
    ] = values;

    vehicles.push({
      name,
      price,
      fuelAvg,
      horsepower,
      torque,
      topSpeed,
      acceleration,
      safety,
      fuelCategory: inferFuelCategory(name, source),
      bodyType: inferBodyType(name),
    });
  });

  return vehicles;
}

export const vehicles: Vehicle[] = [
  ...parseDatabase(petrolDatabase, "petrol-file"),
  ...parseDatabase(evDatabase, "ev-file"),
];

export const vehicleCount = vehicles.length;

console.log("CarMatch AI database check", {
  totalVehicles: vehicleCount,
  bodyTypes: [...new Set(vehicles.map((v) => v.bodyType))],
  fuelCategories: [...new Set(vehicles.map((v) => v.fuelCategory))],
  electricVehicles: vehicles.filter(
    (v) => v.fuelCategory === "Electric",
  ).length,
});
