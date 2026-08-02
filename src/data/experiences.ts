import { images } from "./images";

export const experiences = [
  {
    title: "Riverside Relaxation",
    description:
      "Settle at the water's edge and unwind at your own pace — there's no clock here but the river's.",
    image: images.experienceRelaxation,
  },
  {
    title: "Water Activities & Adventure",
    description:
      "Cross the rope course suspended above the river, or wade straight into its current — a small thrill for every age at the table.",
    image: images.experienceAdventure,
  },
  {
    title: "Family Fun & Day Picnic",
    description:
      "Open lawns, shaded huts and a water play area make it effortless for three generations to share a single afternoon.",
    image: images.experienceFamily,
  },
  {
    title: "Authentic Local Dining",
    description:
      "Home-style meals inspired by the region, served fresh on banana leaves — honest flavours, unchanged by trend.",
    image: images.experienceDining,
  },
  {
    title: "Weekend Getaway",
    description:
      "Stay through to morning in a hut by the water, and wake to a stillness few weekends offer.",
    image: images.experienceGetaway,
  },
] as const;
