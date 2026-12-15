import type { Testimonial } from "@/config/types";

export const testimonialsSectionConfig = {
  seeMoreLabel: "View all",
};

// Add only testimonials about Tarun here. Original reference quotes are removed.
export const testimonialsConfig: Testimonial[] = [];

/** Every authored testimonial in display order. */
export function getAllTestimonials(): Testimonial[] {
  return [...testimonialsConfig].sort((a, b) => a.order - b.order);
}

/** Only the published ones. Used by the home page marquee. */
export function getEnabledTestimonials(): Testimonial[] {
  return getAllTestimonials().filter((item) => item.enabled !== false);
}
