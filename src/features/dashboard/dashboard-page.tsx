import { useEffect, useState } from "react";
import { Activity, ArrowRight, BadgeCheck, CircleUserRound, ExternalLink, Gamepad2, HardDrive, RefreshCw, ShieldCheck, ShoppingBag, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { listAccounts, getSteamPathInfo } from "@/lib/api";
import type { SteamAccountSummary, SteamPathInfo } from "@/lib/types";

const STORE_URL = "https://funpay.com/users/5822711/";

export function DashboardPage() {
  const { t } = useTranslation();
  const [accounts, setAccounts] = useState<SteamAccountSummary[] | null>(null);
  const [steam, setSteam] = useState<SteamPathInfo | null>(null);
  const [updated, setUpdated] = useState(new Date());

  async function refresh() {
    try { const [items, path] = await Promise.all([listAccounts(), getSteamPathInfo()]); setAccounts(items); setSteam(path); setUpdated(new Date()); }
    catch { setAccounts([]); }
  }
  useEffect(() => { void refresh(); }, []);

  const totalBinds = accounts?.reduce((sum, item) => sum + item.bindCount, 0) ?? 0;
  const totalConvars = accounts?.reduce((sum, item) => sum + item.convarCount, 0) ?? 0;
  const latest = accounts?.find((item) => item.isMostRecent) ?? accounts?.[0];

  const statCards = [
    { label: t("dashboard.accounts"), value: accounts === null ? "—" : String(accounts.length), detail: t("dashboard.accountsHint"), icon: Users },
    { label: t("dashboard.binds"), value: accounts === null ? "—" : String(totalBinds), detail: t("dashboard.bindsHint"), icon: Zap },
    { label: t("dashboard.settings"), value: accounts === null ? "—" : String(totalConvars), detail: t("dashboard.settingsHint"), icon: Activity },
    { label: t("dashboard.storage"), value: steam?.cs2CfgDir ? t("dashboard.connected") : t("dashboard.notConnected"), detail: t("dashboard.storageHint"), icon: HardDrive },
  ];

  return <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .42, ease: "easeOut" }} className="ghosty-page flex flex-col gap-7 p-5 md:p-8">
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div><p className="mb-2 text-xs font-semibold uppercase tracking-[.24em] text-primary">{t("dashboard.eyebrow")}</p><h1 className="text-3xl font-bold tracking-tight md:text-4xl">{t("dashboard.welcome")}</h1><p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t("dashboard.subtitle")}</p></div>
      <Button variant="outline" onClick={() => void refresh()} className="rounded-xl"><RefreshCw className="mr-2 size-4"/>{t("dashboard.refresh")}</Button>
    </header>

    <section className="ghosty-hero relative overflow-hidden rounded-3xl border p-6 md:p-8">
      <div className="pointer-events-none absolute -right-12 -top-24 size-72 rounded-full bg-primary/20 blur-3xl"/>
      <div className="relative z-10 max-w-2xl"><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"><ShieldCheck className="size-3.5"/>{t("dashboard.heroBadge")}</div><h2 className="text-2xl font-bold leading-tight md:text-3xl">{t("dashboard.heroTitle")}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{t("dashboard.heroText")}</p><div className="mt-6 flex flex-wrap gap-3"><Button asChild className="rounded-xl"><Link to="/accounts">{t("dashboard.openAccounts")}<ArrowRight className="ml-2 size-4"/></Link></Button><Button asChild variant="outline" className="rounded-xl"><Link to="/compare">{t("dashboard.compare")}</Link></Button></div></div>
    </section>

    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {statCards.map((card, index) => <motion.div key={card.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .07, duration: .35 }} className="ghosty-stat rounded-2xl border p-4"><div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">{card.label}</span><span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary"><card.icon className="size-4"/></span></div><div className="mt-4 text-2xl font-bold tabular-nums">{card.value}</div><p className="mt-1 text-xs text-muted-foreground">{card.detail}</p></motion.div>)}
    </section>

    <section className="grid gap-4 xl:grid-cols-[1.25fr_.75fr]">
      <div className="ghosty-panel rounded-2xl border p-5"><div className="mb-4 flex items-center justify-between"><div><h3 className="font-semibold">{t("dashboard.profileTitle")}</h3><p className="mt-1 text-xs text-muted-foreground">{t("dashboard.profileSubtitle")}</p></div><CircleUserRound className="size-5 text-primary"/></div>
        {latest ? <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-muted/50 p-4"><div><p className="font-semibold">{latest.personaName || latest.accountName || t("dashboard.steamAccount")}</p><p className="mt-1 text-xs text-muted-foreground">Steam ID: {latest.accountId}</p><div className="mt-3 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">{latest.bindCount} {t("dashboard.binds")}</span><span className="rounded-full bg-primary/10 px-2.5 py-1 text-primary">{latest.convarCount} {t("dashboard.settings")}</span></div></div><Button asChild variant="outline" size="sm"><Link to={`/account/${latest.accountId}`}>{t("dashboard.openProfile")}<ArrowRight className="ml-2 size-3.5"/></Link></Button></div> : <div className="rounded-xl bg-muted/50 p-4 text-sm text-muted-foreground">{accounts === null ? t("common.loading") : t("dashboard.noAccounts")}</div>}
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground"><span>{t("dashboard.lastUpdated")}</span><span>{updated.toLocaleTimeString()}</span></div>
      </div>
      <div className="ghosty-panel rounded-2xl border p-5"><div className="mb-4 flex items-center gap-2"><Gamepad2 className="size-5 text-primary"/><h3 className="font-semibold">{t("dashboard.quickActions")}</h3></div><div className="grid gap-2">
        <Link to="/accounts" className="ghosty-action"><Users className="size-4 text-primary"/><span>{t("dashboard.manageAccounts")}</span><ArrowRight className="ml-auto size-4"/></Link>
        <Link to="/compare" className="ghosty-action"><Activity className="size-4 text-primary"/><span>{t("dashboard.compareConfigs")}</span><ArrowRight className="ml-auto size-4"/></Link>
        <Link to="/settings" className="ghosty-action"><Zap className="size-4 text-primary"/><span>{t("dashboard.personalize")}</span><ArrowRight className="ml-auto size-4"/></Link>
      </div></div>
    </section>

    <section className="grid gap-4 lg:grid-cols-2">
      <div className="ghosty-reward rounded-2xl border p-5"><div className="flex items-center gap-2 text-primary"><BadgeCheck className="size-5"/><span className="text-xs font-semibold uppercase tracking-wider">{t("dashboard.community")}</span></div><h3 className="mt-3 text-lg font-bold">{t("dashboard.reviewTitle")}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{t("dashboard.reviewText")}</p><p className="mt-3 text-xs text-muted-foreground">{t("dashboard.reviewNote")}</p></div>
      <div className="ghosty-panel flex flex-col justify-between rounded-2xl border p-5"><div><div className="flex items-center gap-2 text-primary"><ShoppingBag className="size-5"/><span className="text-xs font-semibold uppercase tracking-wider">{t("dashboard.store")}</span></div><h3 className="mt-3 text-lg font-bold">GhostyVdom</h3><p className="mt-2 text-sm text-muted-foreground">{t("dashboard.storeText")}</p></div><Button className="mt-5 w-fit rounded-xl" onClick={() => { void import("@tauri-apps/api/core").then(({ invoke }) => invoke("open_external_url", { url: STORE_URL })).catch(() => { window.open(STORE_URL, "_blank", "noopener,noreferrer"); }); }}>{t("dashboard.visitStore")}<ExternalLink className="ml-2 size-4"/></Button></div>
    </section>
  </motion.div>;
}
