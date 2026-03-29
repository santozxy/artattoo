"use client";
import { Button } from "@/components/ui/button";
import { MonitorSmartphone, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ToggleTheme() {
  const { setTheme, theme } = useTheme();

  const activeDark = theme === "dark" ? "bg-muted/50" : "bg-transparent";
  const activeLight = theme === "light" ? "bg-muted/50" : "bg-transparent";
  const activeSystem = theme === "system" ? "bg-muted/50" : "bg-transparent";

  return (
    <div className="flex items-center justify-between gap-2 w-full">
      <Button
        variant="ghost"
        className={`${activeDark} flex-1`}
        size={"sm"}
        onClick={() => setTheme("dark")}
      >
        <Moon className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        className={`${activeLight} flex-1`}
        onClick={() => setTheme("light")}
        size={"sm"}
      >
        <Sun className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        className={`${activeSystem} flex-1`}
        onClick={() => setTheme("system")}
        size={"sm"}
      >
        <MonitorSmartphone className="h-4 w-4" />
      </Button>
    </div>
  );
}
