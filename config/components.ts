import type { ComponentDoc } from "./types";

/** Home page teaser linking to Playground. */
export const componentsSectionConfig = {
  title: "Playground",
  href: "/vibe-coding",
  /** How many titled Playground cards the home page previews before "See all". */
  previewCount: 4,
  seeMoreLabel: "See all",
  /** Copy for the suggestion entry point, dialog, and submit feedback. */
  suggestion: {
    cardTitle: "Suggest a component",
    cardDescription: "The next block lands in this slot. Tell it what to be.",
    title: "Suggest a component",
    description:
      "Describe the component you want. References and images help it get built.",
    ideaLabel: "Component idea",
    ideaPlaceholder:
      "A command menu with nested pages, recent actions and keyboard navigation.",
    ideaTooShortMessage: "Describe the component in at least 20 characters.",
    referencesLabel: "References",
    referencesPlaceholder:
      "Links to similar components, docs, or demos. One per line.",
    imagesLabel: "Images",
    imagesButton: "Add images or drop them here",
    imagesHint: "PNG, JPG, or WebP. Up to 3 files, 1.5 MB each.",
    removeImageLabel: "Remove image",
    nameLabel: "X handle",
    namePlaceholder: "yourhandle",
    nameRequiredMessage: "Add your X handle so we can reach you about progress.",
    submitLabel: "Send suggestion",
    submittingLabel: "Sending suggestion...",
    successTitle: "Demo suggestion received",
    successDescription: "Demo complete. Nothing was sent to the original author or an external service.",
    successFollowUp: "Sample submission for @{handle}. No message was sent.",
    errorDescription: "The suggestion could not be sent. Try again.",
    rateLimitMessage: "Too many suggestions right now. Try again later.",
    unavailableMessage: "The suggestion box is not set up yet.",
    cancelLabel: "Cancel",
    doneLabel: "Done",
  },
};

export const componentsPageBenefits = [
  {
    icon: "heart",
    title: "Built for interaction",
    description: "Try the motion and details in the live demos.",
  },
  {
    icon: "terminal",
    title: "Install with shadcn",
    description: "Add components from @akoder with one command.",
  },
  {
    icon: "code",
    title: "Source you can edit",
    description: "Edit the component files directly in your project.",
  },
  {
    icon: "sparkle",
    title: "Docs for your agent",
    description: "Copy the Markdown docs or a prompt for your agent.",
  },
] as const;

// Add your own component entries here to populate the section and catalog.
export const componentRegistry: ComponentDoc[] = [];

export function findComponent(id: string): ComponentDoc | undefined {
  return componentRegistry
    .filter((c) => c.enabled !== false)
    .find((c) => c.id === id);
}

export function getEnabledComponents(): ComponentDoc[] {
  return [...componentRegistry]
    .filter((c) => c.enabled !== false)
    .sort((a, b) => a.order - b.order);
}
