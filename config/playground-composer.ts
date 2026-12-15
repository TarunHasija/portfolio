/** Sample content for the local, backend-free composer preview. */
export const playgroundComposerConfig = {
  title: "Composer",
  placeholder: "Hi, what do you need today?",
  branches: ["Main", "Design", "Development"],
  projects: ["project-sea", "Personal portfolio", "Explorations"],
  permissions: ["Bypass all", "Ask before changes", "Read only"],
  models: ["GPT-5.6 Mini", "Claude Sonnet", "Auto"],
  contextUsage: 57,
  uploadDuration: 1100,
  uploadGap: 240,
};

export const composerPermissions = [
  { name: "Auto", description: "Agent decides by itself" },
  { name: "Manual", description: "Always ask before making a change" },
  { name: "Plan mode", description: "Create a plan before proceeding" },
  { name: "Bypass all", description: "Agent handles permission decisions" },
];

export const composerPlugins = [
  { id: "document", label: "Documents", description: "Create and edit documents", name: "Untitled document.docx" },
  { id: "spreadsheet", label: "Spreadsheets", description: "Generate spreadsheets", name: "Untitled spreadsheet.xlsx" },
  { id: "presentation", label: "Presentations", description: "Create marketing assets", name: "Untitled presentation.key" },
  { id: "code", label: "Code blocks", description: "Write and edit existing code", name: "Untitled code.tsx" },
] as const;

// Sample model catalog; selections do not connect to an AI service.
export const composerProviders = [
  { id: "openai", name: "OpenAI", models: ["GPT-5.6 Mini", "GPT-5.6 Terra", "GPT-5.6 Sol", "GPT-5.5", "GPT-5.5 Mini", "GPT-5.4", "GPT-5.4 Mini", "GPT-5.4 Nano", "o5", "o5 Mini", "GPT-OSS 120B", "GPT-OSS 20B"] },
  { id: "anthropic", name: "Anthropic", models: ["Claude Sonnet", "Claude Opus", "Claude Haiku"] },
  { id: "google", name: "Google", models: ["Gemini Pro", "Gemini Flash"] },
];
export const composerEfforts = ["Low", "Medium", "High", "Extra high", "Ultra", "Max"];
