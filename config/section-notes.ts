import type { SectionId, SectionNoteConfig } from "@/config/types";

export const sectionNotes: Partial<Record<SectionId, SectionNoteConfig>> = {
  components: {
    text: "Exploring ideas\nthrough design and code",
    side: "right",
  },
  github: {
    text: "From pixels\nto pull requests",
    side: "right",
  },
  testimonials: {
    text: "Big thanks\nto these folks",
    side: "left",
  },
  bookshelf: {
    text: "A little inspiration\nfrom Austin Kleon",
    side: "right",
  },
};
