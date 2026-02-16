import { SERVICE_AREAS } from "@/lib/constants";

export function getServiceArea(slug: string) {
  return SERVICE_AREAS.find((area) => area.slug === slug);
}

export function getNearbyAreas(slug: string) {
  const area = getServiceArea(slug);
  if (!area) return [];
  return area.nearby
    .map((nearbySlug) => getServiceArea(nearbySlug))
    .filter(Boolean);
}

export function getAllServiceAreaSlugs() {
  return SERVICE_AREAS.map((area) => area.slug);
}
