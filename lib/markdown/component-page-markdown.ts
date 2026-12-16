import type { ComponentDoc } from "@/config/types";
import { getAddCommands } from "@/config/registry";

export function formatComponentPageMarkdown(
  component: ComponentDoc,
  docs: string,
): string {
  const installation = component.distribution === "local"
    ? "## Local component\n\nThis adaptation is included in the portfolio source and is not published to a registry."
    : `## Installation\n\n\`\`\`bash\n${getAddCommands(component.id).npm}\n\`\`\``;
  return `# ${component.title}\n\n${component.description}\n\n${installation}\n\n${docs.trim()}\n`;
}
