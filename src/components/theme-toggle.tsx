"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Penyimpanan diblokir: tema tetap berganti untuk halaman ini.
    }
  }

  return (
    <Button variant="ghost" size="icon-lg" className="size-11" onClick={toggle} aria-label={label}>
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </Button>
  );
}
