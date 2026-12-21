import { SkillPreview } from "./skill-preview";

export function Bookmarks() {
  return <section className="border-t border-dashed">
    <h2 className="section-heading">Skills I build for AI</h2>
    <div className="border-t border-border"><SkillPreview /></div>
  </section>;
}
