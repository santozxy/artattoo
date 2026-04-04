"use client";

import { Plus } from "lucide-react";

export function FloatingActionButton() {
  return (
    <Plus
      size={20}
      className="fixed right-10 bottom-10 z-50 h-14 w-14 rounded-full bg-primary p-3 text-white"
    />
  );
}
