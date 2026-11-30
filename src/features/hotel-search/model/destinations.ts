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
