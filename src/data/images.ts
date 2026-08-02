export type ImageSlot = {
  src: string;
  alt: string;
  label: string;
};

function slot(src: string, alt: string, label: string): ImageSlot {
  return { src: `/images/${src}`, alt, label };
}

export const images = {
  hero: slot(
    "river-rope-course-wide.jpg",
    "Guests crossing the aerial rope course strung over the river at Khaam Siraa",
    "Hero — river rope course"
  ),
  aboutMain: slot(
    "boardwalk-lanterns.jpg",
    "Covered boardwalk with paper lanterns and hanging flower pots connecting the riverside huts",
    "About — lantern-lit boardwalk"
  ),
  aboutFloating: slot(
    "river-wideview-dusk.jpg",
    "Wide view of the river at dusk with riverside seating and the rope course in the distance",
    "About floating card — river at dusk"
  ),
  experienceRelaxation: slot(
    "river-wideview-dusk.jpg",
    "Riverside seating area with colourful chairs at the water's edge",
    "Experience — Riverside Relaxation"
  ),
  experienceAdventure: slot(
    "river-rope-course-sunny.jpg",
    "Aerial rope course strung across the river on a sunny day",
    "Experience — Water Activities & Adventure"
  ),
  experienceDining: slot(
    "dining-banana-leaf.jpg",
    "Home-style Northeast Indian meal served on banana leaves",
    "Experience — Authentic Local Dining"
  ),
  experienceFamily: slot(
    "water-park-inflatable.jpg",
    "Inflatable water play area for children beside the river",
    "Experience — Family Fun & Day Picnic"
  ),
  experienceGetaway: slot(
    "hut-riverside-1.jpg",
    "Thatched riverside hut with curtains, shaded by large trees",
    "Experience — Weekend Getaway"
  ),
  stayHut1: slot(
    "hut-riverside-1.jpg",
    "Thatched-roof riverside hut with white curtains over the water",
    "Stay — riverside hut, tree-shaded"
  ),
  stayHut2: slot(
    "hut-riverside-2.jpg",
    "Riverside hut with red roof and open deck seating over the water",
    "Stay — riverside hut with deck"
  ),
  contactHero: slot(
    "river-wideview-dusk.jpg",
    "Riverside seating area at Khaam Siraa at dusk",
    "Contact page banner — riverside at dusk"
  ),
} as const;

export const galleryImages: ImageSlot[] = [
  slot(
    "river-rope-course-wide.jpg",
    "Aerial rope course strung over the river",
    "Gallery — rope course, wide angle"
  ),
  slot(
    "boardwalk-lanterns.jpg",
    "Covered boardwalk strung with paper lanterns",
    "Gallery — lantern-lit boardwalk"
  ),
  slot(
    "water-park-inflatable.jpg",
    "Inflatable water play area beside the river",
    "Gallery — inflatable water park"
  ),
  slot(
    "hut-riverside-1.jpg",
    "Thatched riverside hut shaded by trees",
    "Gallery — riverside hut"
  ),
  slot(
    "dining-banana-leaf.jpg",
    "Home-style meal served on banana leaves",
    "Gallery — authentic local dining"
  ),
  slot(
    "river-rope-course-sunny.jpg",
    "Rope course over the river in bright sunshine",
    "Gallery — rope course, sunny"
  ),
  slot(
    "hut-riverside-2.jpg",
    "Riverside hut with red roof and open deck",
    "Gallery — riverside hut with deck"
  ),
  slot(
    "river-wideview-dusk.jpg",
    "Wide view of the river at dusk with riverside seating",
    "Gallery — river at dusk"
  ),
];
