import type { DestinationId } from "../model/destinations";
import type { HotelOffer } from "../model/hotel-offer";

type MockHotel = Pick<
  HotelOffer,
  "id" | "name" | "neighborhood" | "stars" | "guestRating" | "reviewCount" | "amenities" | "roomCapacity"
> & {
  baseRoomPrice: number;
  inventory: number;
};

export const hotelCatalog = {
  tehran: [
    {
      id: "thr-01", name: "هتل آفتاب", neighborhood: "ولیعصر",
      stars: 4, guestRating: 8.7, reviewCount: 156,
      amenities: ["breakfast", "wifi", "parking"],
      roomCapacity: 3, baseRoomPrice: 3_900_000, inventory: 6,
    },
    {
      id: "thr-02", name: "هتل البرز", neighborhood: "تجریش",
      stars: 5, guestRating: 9.2, reviewCount: 210,
      amenities: ["pool", "breakfast", "restaurant"],
      roomCapacity: 4, baseRoomPrice: 6_450_000, inventory: 4,
    },
    {
      id: "thr-03", name: "هتل ارغوان", neighborhood: "فردوسی",
      stars: 3, guestRating: 8.0, reviewCount: 94,
      amenities: ["wifi", "breakfast"],
      roomCapacity: 2, baseRoomPrice: 2_280_000, inventory: 7,
    },
  ],
  mashhad: [
    {
      id: "mhd-01", name: "هتل سپیده", neighborhood: "خیابان امام رضا",
      stars: 4, guestRating: 8.6, reviewCount: 171,
      amenities: ["breakfast", "restaurant", "wifi"],
      roomCapacity: 4, baseRoomPrice: 3_450_000, inventory: 7,
    },
    {
      id: "mhd-02", name: "هتل آسمان شرق", neighborhood: "بلوار سجاد",
      stars: 5, guestRating: 9.0, reviewCount: 126,
      amenities: ["pool", "parking", "breakfast"],
      roomCapacity: 3, baseRoomPrice: 5_800_000, inventory: 5,
    },
    {
      id: "mhd-03", name: "هتل اقاقیا", neighborhood: "طبرسی",
      stars: 3, guestRating: 7.9, reviewCount: 78,
      amenities: ["wifi", "restaurant"],
      roomCapacity: 2, baseRoomPrice: 1_940_000, inventory: 4,
    },
  ],
  shiraz: [
    {
      id: "syz-01", name: "هتل نارنجستان", neighborhood: "زندیه",
      stars: 4, guestRating: 9.1, reviewCount: 184,
      amenities: ["breakfast", "wifi", "parking"],
      roomCapacity: 3, baseRoomPrice: 3_600_000, inventory: 5,
    },
    {
      id: "syz-02", name: "هتل باغ سرو", neighborhood: "قصرالدشت",
      stars: 5, guestRating: 8.8, reviewCount: 142,
      amenities: ["pool", "restaurant", "breakfast"],
      roomCapacity: 4, baseRoomPrice: 5_250_000, inventory: 4,
    },
    {
      id: "syz-03", name: "هتل بهارنارنج", neighborhood: "اطراف حافظیه",
      stars: 3, guestRating: 8.4, reviewCount: 103,
      amenities: ["wifi", "breakfast"],
      roomCapacity: 2, baseRoomPrice: 2_320_000, inventory: 6,
    },
  ],
  isfahan: [
    {
      id: "ifn-01", name: "هتل فیروزه", neighborhood: "نقش جهان",
      stars: 4, guestRating: 8.9, reviewCount: 132,
      amenities: ["breakfast", "restaurant", "wifi"],
      roomCapacity: 3, baseRoomPrice: 3_780_000, inventory: 5,
    },
    {
      id: "ifn-02", name: "هتل چهارباغ", neighborhood: "چهارباغ عباسی",
      stars: 5, guestRating: 9.3, reviewCount: 219,
      amenities: ["pool", "parking", "breakfast"],
      roomCapacity: 4, baseRoomPrice: 6_060_000, inventory: 4,
    },
    {
      id: "ifn-03", name: "هتل شمعدانی", neighborhood: "جلفا",
      stars: 3, guestRating: 8.5, reviewCount: 98,
      amenities: ["wifi", "breakfast"],
      roomCapacity: 2, baseRoomPrice: 2_540_000, inventory: 6,
    },
  ],
  kish: [
    {
      id: "kih-01", name: "هتل ساحل مرجان", neighborhood: "ساحل مرجان",
      stars: 4, guestRating: 8.8, reviewCount: 169,
      amenities: ["breakfast", "wifi", "restaurant"],
      roomCapacity: 3, baseRoomPrice: 4_690_000, inventory: 6,
    },
    {
      id: "kih-02", name: "هتل افق آبی", neighborhood: "بلوار دریا",
      stars: 5, guestRating: 9.4, reviewCount: 247,
      amenities: ["pool", "parking", "breakfast"],
      roomCapacity: 4, baseRoomPrice: 7_200_000, inventory: 4,
    },
    {
      id: "kih-03", name: "هتل صدف", neighborhood: "میدان امیرکبیر",
      stars: 3, guestRating: 8.2, reviewCount: 115,
      amenities: ["wifi", "breakfast"],
      roomCapacity: 2, baseRoomPrice: 2_980_000, inventory: 5,
    },
  ],
  yazd: [
    {
      id: "azd-01", name: "هتل خشت و آفتاب", neighborhood: "فهادان",
      stars: 4, guestRating: 9.2, reviewCount: 117,
      amenities: ["breakfast", "wifi", "restaurant"],
      roomCapacity: 3, baseRoomPrice: 3_210_000, inventory: 5,
    },
    {
      id: "azd-02", name: "هتل بادگیر", neighborhood: "اطراف امیرچخماق",
      stars: 5, guestRating: 8.7, reviewCount: 87,
      amenities: ["parking", "breakfast", "restaurant"],
      roomCapacity: 4, baseRoomPrice: 4_920_000, inventory: 4,
    },
    {
      id: "azd-03", name: "هتل حیاط آبی", neighborhood: "یزد قدیم",
      stars: 2, guestRating: 8.3, reviewCount: 64,
      amenities: ["wifi", "breakfast"],
      roomCapacity: 2, baseRoomPrice: 1_760_000, inventory: 3,
    },
  ],
} satisfies Record<DestinationId, readonly MockHotel[]>;
