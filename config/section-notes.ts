import type { SectionId, SectionNoteConfig } from "@/config/types";

export const sectionNotes: Partial<Record<SectionId, SectionNoteConfig>> = {
  components: {
    text: "Exploring ideas\nthrough design and code",
    side: "right",
  },
  insights: {
    text: "Visitors and views\nover the last 7 days",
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
