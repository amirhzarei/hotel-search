export const hotelStars = [2, 3, 4, 5] as const;
export type HotelStars = (typeof hotelStars)[number];

export type Amenity = "breakfast" | "wifi" | "parking" | "pool" | "restaurant";

export type HotelOffer = {
  id: string;
  name: string;
  neighborhood: string;
  stars: HotelStars;
  guestRating: number;
  reviewCount: number;
  amenities: readonly Amenity[];
  roomCapacity: number;
  availableRooms: number;
  averageNightlyRoomPrice: number;
  totalStayPrice: number;
};

export type HotelSearchResponse =
  | { ok: true; offers: HotelOffer[] }
  | { ok: false; code: "unavailable" };
