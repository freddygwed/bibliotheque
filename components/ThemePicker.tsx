"use client";
import { useState } from "react";
import Link from "next/link";
import { THEMES, type Theme } from "@/lib/themes";

interface ThemePickerProps {
  current: Theme;
  languageCode?: string; // langue à conserver en changeant de thème
}

export default function ThemePicker({ current, languageCode }: ThemePickerProps) {
  const [open, setOpen] = useState(false); // état de la liste sous lg

  return (
    <nav aria-label="Thèmes">
      {/* Sous lg : la liste est repliée derrière ce bouton */}
      <button
        type="button"
        className="flex min-h-12 w-full items-center justify-between rounded-md border border-gray-400 px-4 font-semibold lg:hidden"
        aria-expanded={open}
        aria-controls="theme-list"
        onClick={() => setOpen(!open)}
      >
        Thème : {current.label}
        <span aria-hidden="true">{open ? "▲" : "▼"}</span>
      </button>

      {/* À partir de lg : la liste est toujours visible */}
      <h2 className="mb-4 hidden text-xl font-bold lg:block">Thèmes</h2>
      <ul
        id="theme-list"
        className={`${open ? "grid" : "hidden"} mt-2 gap-2 sm:grid-cols-2 lg:mt-0 lg:grid lg:grid-cols-1`}
      >
        {THEMES.map((theme) => {
          const active = theme.slug === current.slug;
          return (
            <li key={theme.slug}>
              <Link
                href={`/?theme=${theme.slug}${languageCode ? `&langue=${languageCode}` : ""}`}
                aria-current={active ? "true" : undefined}
                className={`flex min-h-11 items-center rounded-md border px-4 ${
                  active
                    ? "border-gray-800 bg-gray-800 font-semibold text-white"
                    : "border-gray-400 hover:bg-gray-100"
                }`}
                onClick={() => setOpen(false)}
              >
                {theme.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
