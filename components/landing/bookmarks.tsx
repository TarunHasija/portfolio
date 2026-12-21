import { SkillPreview } from "./skill-preview";

export function Bookmarks() {
  return <section className="border-t border-dashed">
    <h2 className="section-heading">Skills I build for AI</h2>
    <div className="grid grid-cols-1 border-t border-border sm:grid-cols-2">
      <SkillPreview skill="design-variants" />
      <SkillPreview skill="missing-states-audit" />
    </div>
  </section>;
}
