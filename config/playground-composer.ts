/** Sample content for the local, backend-free composer preview. */
export const playgroundComposerConfig = {
  title: "Composer",
  placeholder: "Hi, what do you need today?",
  branches: ["Main", "Design", "Development"],
  projects: ["magica-mac-app", "Personal portfolio", "Explorations"],
  uploadDuration: 1100,
  uploadGap: 240,
};

export const composerPlugins = [
  { id: "document", label: "Documents", description: "Create and edit documents", name: "Untitled document.docx" },
  { id: "spreadsheet", label: "Spreadsheets", description: "Generate spreadsheets", name: "Untitled spreadsheet.xlsx" },
  { id: "presentation", label: "Presentations", description: "Create marketing assets", name: "Untitled presentation.key" },
  { id: "code", label: "Code blocks", description: "Write and edit existing code", name: "Untitled code.tsx" },
] as const;

export const composerContextFiles = [
  { name: "Project brief.md", description: "Goals and scope", content: "# Project brief\nBuild a clear, accessible product experience with thoughtful interaction details." },
  { name: "Design guidelines.md", description: "Visual and interaction principles", content: "# Design guidelines\nUse consistent spacing, clear hierarchy, accessible contrast, and reduced-motion support." },
  { name: "Product notes.md", description: "Ideas and requirements", content: "# Product notes\nExplore reusable components, responsive layouts, and useful feedback states." },
] as const;

export const composerConnectors = ["GitHub", "Google Drive", "Notion"] as const;
