import { CrosshairIcon, GitCompareArrowsIcon, UsersIcon, ExternalLinkIcon, PaletteIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";

import { cn } from "@/lib/utils";

import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

const NAV_ITEMS = [
  { to: "/", labelKey: "shell.nav.accounts", icon: UsersIcon },
  { to: "/compare", labelKey: "shell.nav.compare", icon: GitCompareArrowsIcon },
] as const;

const ACCENTS = [
  { name: "Violet", value: "#a52cff" },
  { name: "Blue", value: "#477dff" },
  { name: "Rose", value: "#e34b88" },
  { name: "Green", value: "#2bbf83" },
  { name: "Amber", value: "#e99a35" },
];

const ACCENT_KEY = "ghostyvdom-accent";

export function Sidebar() {
  const { t } = useTranslation();
  const [accent, setAccent] = useState(() =>
    typeof window === "undefined" ? ACCENTS[0].value : window.localStorage.getItem(ACCENT_KEY) || ACCENTS[0].value,
  );

  useEffect(() => {
    document.documentElement.style.setProperty("--brand-accent", accent);
    document.documentElement.style.setProperty("--brand-accent-soft", `${accent}22`);
    window.localStorage.setItem(ACCENT_KEY, accent);
  }, [accent]);

  return (
    <aside className="ghosty-sidebar flex w-60 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-3 border-b px-4 py-4">
        <div className="ghosty-mark flex size-9 shrink-0 items-center justify-center rounded-xl text-white">
          <CrosshairIcon className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold tracking-tight">GhostyVdom</p>
          <p className="truncate text-[11px] text-muted-foreground">Launcher CFG</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[.2em] text-muted-foreground">Workspace</p>
        {NAV_ITEMS.map(({ to, labelKey, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              cn(
                "ghosty-nav flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-foreground",
                isActive && "ghosty-nav-active text-foreground",
              )
            }
          >
            <Icon className="size-[17px]" />
            {t(labelKey)}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-3 border-t p-3">
        <div className="space-y-2 px-1">
          <div className="flex items-center gap-2 text-[11px] font-medium text-muted-foreground">
            <PaletteIcon className="size-3.5" />
            Accent color
          </div>
          <div className="flex items-center gap-2">
            {ACCENTS.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-label={item.name}
                title={item.name}
                onClick={() => setAccent(item.value)}
                className={cn("ghosty-swatch size-5 rounded-full transition-transform hover:scale-110", accent === item.value && "ghosty-swatch-active")}
                style={{ backgroundColor: item.value }}
              />
            ))}
          </div>
        </div>
        <LanguageSwitcher />
        <ThemeToggle />
        <a
          className="ghosty-store-link flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold"
          href="https://funpay.com/users/5822711/"
          target="_blank"
          rel="noreferrer noopener"
        >
          <span>Магазин GhostyVdom</span>
          <ExternalLinkIcon className="size-3.5" />
        </a>
        <p className="px-1 text-[10px] text-muted-foreground">Автор и бренд: GhostyVdom</p>
      </div>
    </aside>
  );
}
