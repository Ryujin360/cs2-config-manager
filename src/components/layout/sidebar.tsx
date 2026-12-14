import { Activity, Crosshair, LayoutDashboard, Palette, Settings2, ShoppingBag, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

const NAV_ITEMS = [
  { to: "/", labelKey: "shell.nav.overview", icon: LayoutDashboard, end: true },
  { to: "/accounts", labelKey: "shell.nav.accounts", icon: Users },
  { to: "/compare", labelKey: "shell.nav.compare", icon: Activity },
  { to: "/settings", labelKey: "shell.nav.settings", icon: Settings2 },
] as const;

export function Sidebar() {
 const { t } = useTranslation();
 return <aside className="ghosty-sidebar flex w-[250px] shrink-0 flex-col border-r text-sidebar-foreground">
  <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5"><div className="ghosty-mark grid size-10 place-items-center rounded-2xl text-white"><Crosshair className="size-5"/></div><div><p className="text-sm font-extrabold tracking-wide">GhostyVdom</p><p className="text-[11px] tracking-[.16em] text-muted-foreground">LAUNCHER CFG</p></div></div>
  <div className="px-4 pb-2 pt-6 text-[10px] font-bold uppercase tracking-[.22em] text-muted-foreground">{t("shell.navigation")}</div>
  <nav className="flex-1 space-y-1 px-3">{NAV_ITEMS.map(({to,labelKey,icon:Icon,...rest})=><NavLink key={to} to={to} end={"end" in rest ? rest.end : false} className={({isActive})=>cn("ghosty-nav group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-muted-foreground",isActive&&"ghosty-nav-active text-foreground")}><Icon className="size-[18px] transition-transform group-hover:scale-110"/>{t(labelKey)}<span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary opacity-0 transition-opacity group-[.ghosty-nav-active]:opacity-100"/></NavLink>)}</nav>
  <div className="space-y-3 border-t border-white/10 p-4"><div className="flex items-center gap-2 px-1 text-[11px] font-semibold text-muted-foreground"><Palette className="size-3.5"/>{t("shell.personalization")}</div><LanguageSwitcher/><ThemeToggle/><a href="https://funpay.com/users/5822711/" target="_blank" rel="noreferrer noopener" onClick={(event)=>{event.preventDefault(); void import("@tauri-apps/api/core").then(({invoke})=>invoke("open_external_url",{url:"https://funpay.com/users/5822711/"})).catch(()=>{window.open("https://funpay.com/users/5822711/","_blank","noopener,noreferrer");});}} className="ghosty-store-link flex items-center justify-between rounded-xl px-3 py-3 text-xs font-bold"><span className="flex items-center gap-2"><ShoppingBag className="size-4"/>Магазин GhostyVdom</span><Activity className="size-3.5"/></a><p className="px-1 text-[10px] text-muted-foreground">GhostyVdom · CS2 Toolkit</p></div>
 </aside>;
}
