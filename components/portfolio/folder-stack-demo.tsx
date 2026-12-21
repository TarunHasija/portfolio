import { FolderStack } from "@/components/ui/folder-stack";

export function FolderStackDemo({ staticPreview = false }: { staticPreview?: boolean }) {
  return <FolderStack staticPreview={staticPreview} />;
}
