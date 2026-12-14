import { useEffect, useState } from "react";
import { Check, Moon, Palette, Sparkles, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const themes = [
 { id: "violet", label: "Violet", accent: "#a52cff", background: "#100d18" },
 { id: "ocean", label: "Ocean", accent: "#3987ff", background: "#0b1421" },
 { id: "crimson", label: "Crimson", accent: "#ed527d", background: "#1b1018" },
 { id: "emerald", label: "Emerald", accent: "#20b889", background: "#0d1917" },
 { id: "amber", label: "Amber", accent: "#e6a23c", background: "#1b1710" },
] as const;

export function SettingsPage() {
 const { t } = useTranslation();
 const [selected, setSelected] = useState(() => localStorage.getItem("ghostyvdom-theme") || "violet");
 const [motionEnabled, setMotionEnabled] = useState(() => localStorage.getItem("ghostyvdom-motion") !== "off");
 const [mode, setMode] = useState<"dark"|"light">(() => localStorage.getItem("cs2cm-theme") === "light" ? "light" : "dark");
 useEffect(() => { document.documentElement.dataset.skin = selected; localStorage.setItem("ghostyvdom-theme", selected); }, [selected]);
 useEffect(() => { document.documentElement.classList.toggle("motion-off", !motionEnabled); localStorage.setItem("ghostyvdom-motion", motionEnabled ? "on" : "off"); }, [motionEnabled]);
 function setModePersist(value: "dark"|"light") { setMode(value); localStorage.setItem("cs2cm-theme", value); document.documentElement.classList.toggle("dark", value === "dark"); }
 return <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} className="flex flex-col gap-7 p-5 md:p-8">
  <header><p className="text-xs font-semibold uppercase tracking-[.22em] text-primary">{t("settings.eyebrow")}</p><h1 className="mt-2 text-3xl font-bold">{t("settings.title")}</h1><p className="mt-2 text-sm text-muted-foreground">{t("settings.subtitle")}</p></header>
  <section className="ghosty-panel rounded-2xl border p-5"><div className="mb-4 flex items-center gap-2"><Palette className="size-5 text-primary"/><div><h2 className="font-semibold">{t("settings.colorTheme")}</h2><p className="text-xs text-muted-foreground">{t("settings.colorThemeHint")}</p></div></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{themes.map(theme=><button key={theme.id} onClick={()=>setSelected(theme.id)} className={`rounded-2xl border p-3 text-left transition-all hover:-translate-y-0.5 ${selected===theme.id?"border-primary ring-2 ring-primary/20":"border-border"}`}><div className="mb-3 flex h-16 items-end gap-1 overflow-hidden rounded-xl p-2" style={{background:theme.background}}><span className="h-7 w-1/3 rounded-md" style={{background:theme.accent}}/><span className="h-10 w-1/3 rounded-md bg-white/10"/><span className="h-5 flex-1 rounded-md bg-white/15"/></div><div className="flex items-center justify-between"><span className="text-sm font-medium">{theme.label}</span>{selected===theme.id&&<Check className="size-4 text-primary"/>}</div></button>)}</div></section>
  <section className="ghosty-panel rounded-2xl border p-5"><div className="mb-4 flex items-center gap-2"><Sparkles className="size-5 text-primary"/><div><h2 className="font-semibold">{t("settings.appearance")}</h2><p className="text-xs text-muted-foreground">{t("settings.appearanceHint")}</p></div></div><div className="flex flex-wrap gap-2"><button onClick={()=>setModePersist("dark")} className={`rounded-xl border px-4 py-3 text-sm ${mode==="dark"?"border-primary bg-primary/10":"border-border"}`}><Moon className="mr-2 inline size-4"/>{t("settings.dark")}</button><button onClick={()=>setModePersist("light")} className={`rounded-xl border px-4 py-3 text-sm ${mode==="light"?"border-primary bg-primary/10":"border-border"}`}><Sun className="mr-2 inline size-4"/>{t("settings.light")}</button><button onClick={()=>setMotionEnabled(v=>!v)} className={`rounded-xl border px-4 py-3 text-sm ${motionEnabled?"border-primary bg-primary/10":"border-border"}`}>{motionEnabled?t("settings.motionOn"):t("settings.motionOff")}</button></div></section>
 </motion.div>;
}
