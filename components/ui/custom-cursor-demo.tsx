"use client";

import { CustomCursor, CustomCursorTarget } from "@/components/ui/custom-cursor";
import { Plus } from "lucide-react";

export default function CustomCursorDemo() {
  return (
    <CustomCursor className="w-full" color="#3876f2" layout="demo">
      <div className="flex flex-col items-center gap-6">
        <p className="text-sm text-muted-foreground">Move your pointer over the target</p>
        <CustomCursorTarget aria-label="Interactive target" className="rounded-2xl border bg-background text-foreground shadow-sm" size="lg">
          <Plus aria-hidden="true" className="size-7" strokeWidth={1.5} />
        </CustomCursorTarget>
      </div>
    </CustomCursor>
  );
}
