import { redirect } from "next/navigation";

// Keep old bookmarks useful without exposing a separate source-code page.
export default function HiCollegeUserCardPage() {
  redirect("/playground#hicollege-user-card");
}
