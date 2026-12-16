import { redirect } from "next/navigation";

// Keep old bookmarks useful without exposing a separate source-code page.
export default function HiCollegeUserCardPage() {
  redirect("/vibe-coding#vibe-2");
}
