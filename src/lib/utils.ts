
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

// Debounce function from original utils.ts
export function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return function (this: any, ...args: Parameters<T>) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

// Combines class names, handling conditional classes and merging Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// --- New additions for location validation ---

// Center point for the validation radius
const TIRUPATI_COORDS = {
  lat: 13.6288,
  lon: 79.4192,
};

// The maximum allowed distance from the center (in kilometers)
const MAX_RADIUS_KM = 50;

/**
 * Calculates the Haversine distance between two points on the earth.
 * @param coords1 - The first point's coordinates { lat, lon }.
 * @param coords2 - The second point's coordinates { lat, lon }.
 * @returns The distance in kilometers.
 */
export function haversineDistance(
  coords1: { lat: number; lon: number },
  coords2: { lat: number; lon: number }
): number {
  const toRad = (x: number) => (x * Math.PI) / 180;
  const R = 6371; // Earth's radius in kilometers

  const dLat = toRad(coords2.lat - coords1.lat);
  const dLon = toRad(coords2.lon - coords1.lon);
  const lat1 = toRad(coords1.lat);
  const lat2 = toRad(coords2.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

/**
 * Checks if a given location is within the allowed radius from Tirupati.
 * @param locationCoords - The coordinates { lat, lon } of the location to check.
 * @returns True if the location is within the radius, false otherwise.
 */
export function isWithinRadius(locationCoords: { lat: number; lon: number }): boolean {
  const distance = haversineDistance(TIRUPATI_COORDS, locationCoords);
  return distance <= MAX_RADIUS_KM;
}
