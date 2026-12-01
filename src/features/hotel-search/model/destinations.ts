export const destinations = {
  tehran: "تهران",
  mashhad: "مشهد",
  shiraz: "شیراز",
  isfahan: "اصفهان",
  kish: "کیش",
  yazd: "یزد",
} as const;

export type DestinationId = keyof typeof destinations;

export function isDestination(value: string): value is DestinationId {
  return Object.hasOwn(destinations, value);
}

export const destinationIds = Object.keys(destinations).filter(isDestination);

function normalizeDestinationText(value: string): string {
  return value.normalize("NFKC").replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[\s\u200c]/g, "");
}

export function matchesDestination(id: DestinationId, query: string): boolean {
  return normalizeDestinationText(destinations[id]).includes(normalizeDestinationText(query));
}
