import { images } from "./images";

export const rooms = [
  {
    slug: "shaded-riverside-hut",
    name: "Shaded Riverside Hut",
    description:
      "Thatched roof, tall trees overhead, and the river close enough to hear from bed — nothing between you and the outdoors but a curtain.",
    highlights: ["River-facing", "Tree-shaded", "Curtained sit-out"],
    image: images.stayHut1,
  },
  {
    slug: "riverside-deck-hut",
    name: "Riverside Deck Hut",
    description:
      "An open deck built out over the water, made for evenings that run long — good conversation, better views.",
    highlights: ["Open deck", "Over-water seating", "Good for groups"],
    image: images.stayHut2,
  },
  {
    slug: "family-cottage",
    name: "Family Cottage",
    description:
      "Room enough for the whole family to spread out, a few steps from the water park — built for weekends spent entirely on a child's schedule.",
    highlights: ["Sleeps 4", "Attached bath", "Near the play area"],
    image: {
      src: "/images/room-family-cottage.jpg",
      alt: "Family Cottage interior at Khaam Siraa",
      label: "Stay — Family Cottage interior (photo pending)",
    },
  },
  {
    slug: "standard-riverside-room",
    name: "Standard Riverside Room",
    description:
      "An easy walk from the river's edge — a considered room for guests who ask only for a good bed and a quiet night.",
    highlights: ["Double bed", "Fan / AC", "Walk to river"],
    image: {
      src: "/images/room-standard.jpg",
      alt: "Standard Riverside Room interior at Khaam Siraa",
      label: "Stay — Standard Room interior (photo pending)",
    },
  },
] as const;
