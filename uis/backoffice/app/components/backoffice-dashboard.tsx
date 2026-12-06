"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CubeIcon, EditIcon, HamburgerIcon, MessageIcon, ProfileIcon, SettingsIcon } from "@shared/icons";
import type { Locale } from "../i18n";
import { SalesContent } from "./sales-content";

const copy = {
  es: {
    preview: "Vista previa · Datos de ejemplo", menu: "Menú", navigation: "Navegación", profile: "Mi perfil", dashboard: "Panel de control", overview: "Resumen del taller", welcome: "Todo tu taller, en un solo lugar.", actions: "Accesos rápidos", soon: "Próximamente",
    nav: ["Dashboard", "Ventas", "Portfolio y media", "Catálogo de productos", "Encargos", "Gestión de usuarios", "Biblioteca de archivos", "Incidencias", "Calendario", "Estadísticas", "Perfil"],
    shortcuts: ["Nuevo producto", "Subir media", "Subir modelo 3D", "Crear evento"],
    metrics: ["Ventas brutas", "Visitas a la página", "Pedidos totales", "Descargas completadas", "Ventas totales"],
    chart: "Evolución de ventas", chartSubtitle: "Ingresos netos por categoría", periods: ["Semana", "Mes", "Año"], categories: ["Modelos 3D", "Productos terminados", "Encargos"],
    sales: "Ventas recientes", commissions: "Encargos recibidos", salesSubtitle: "Últimos pedidos", commissionsSubtitle: "Pendientes de revisión", emptySales: "No hay ventas recientes.", emptyCommissions: "No hay encargos pendientes de revisión.", order: "Pedido", request: "Solicitud", preparing: "En preparación", review: "Pendiente de revisión", customer: "Cliente de ejemplo", example: "Ejemplo", amount: "Importe", date: "Fecha", status: "Estado", mobileNav: "Abrir navegación",
    dayLabels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"], weekLabels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4"], monthLabels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
  },
  en: {
    preview: "Preview · Sample data", menu: "Menu", navigation: "Navigation", profile: "My profile", dashboard: "Dashboard", overview: "Workshop overview", welcome: "Your workshop, all in one place.", actions: "Quick actions", soon: "Coming soon",
    nav: ["Dashboard", "Sales", "Portfolio & media", "Product catalog", "Commissions", "User management", "Asset vault", "Incidents", "Calendar", "Statistics", "Profile"],
    shortcuts: ["New product", "Upload media", "Upload 3D model", "Create event"],
    metrics: ["Gross sales", "Page visits", "Total orders", "Downloads completed", "Total sales"],
    chart: "Sales overview", chartSubtitle: "Net revenue by category", periods: ["Week", "Month", "Year"], categories: ["3D models", "Finished products", "Commissions"],
    sales: "Recent sales", commissions: "Incoming commissions", salesSubtitle: "Latest orders", commissionsSubtitle: "Awaiting review", emptySales: "No recent sales.", emptyCommissions: "No commissions awaiting review.", order: "Order", request: "Request", preparing: "Preparing", review: "Awaiting review", customer: "Sample customer", example: "Sample", amount: "Amount", date: "Date", status: "Status", mobileNav: "Open navigation",
    dayLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], weekLabels: ["Week 1", "Week 2", "Week 3", "Week 4"], monthLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
} as const;

type Entry = { id: string; title: Record<Locale, string>; date: string; amount?: string };
type DashboardData = { sales: Entry[]; commissions: Entry[] };

const sampleData: DashboardData = {
  sales: [{ id: "PED-2026-0142", title: { es: "Kit de casco", en: "Helmet kit" }, date: "24.11.2026", amount: "145,00 €" }, { id: "PED-2026-0141", title: { es: "Modelo 3D", en: "3D model" }, date: "22.11.2026", amount: "25,00 €" }],
  commissions: [{ id: "ENC-2026-0038", title: { es: "Pieza personalizada", en: "Custom prop" }, date: "25.11.2026" }],
};

const chartData = [
  [[18, 30, 12], [12, 24, 18], [25, 34, 15], [20, 40, 20], [30, 38, 22], [15, 25, 14], [10, 20, 12]],
  [[18, 30, 15], [25, 38, 20], [20, 32, 18], [30, 40, 22]],
  [[12, 24, 12], [15, 25, 15], [20, 28, 16], [18, 32, 18], [22, 30, 20], [25, 32, 18], [20, 35, 18], [25, 38, 20], [30, 35, 20], [24, 40, 22], [32, 38, 20], [30, 42, 23]],
] as const;

const navIcons = [CubeIcon, EditIcon, CubeIcon, CubeIcon, MessageIcon, ProfileIcon, CubeIcon, MessageIcon, SettingsIcon, EditIcon, ProfileIcon];
const shortcutIcons = [CubeIcon, EditIcon, CubeIcon, SettingsIcon];
const webOrigin = process.env.NEXT_PUBLIC_WEB_URL ?? (process.env.NODE_ENV === "production" ? "https://3dcosprops.com" : "http://localhost:3000");

function Navigation({ locale, page }: { locale: Locale; page: "dashboard" | "sales" }) {
  const text = copy[locale];
  return <nav aria-label={text.navigation}>
    <p className="mb-3 px-3 font-label text-[10px] uppercase text-text-dim">{text.navigation}</p>
    <ul className="space-y-1">{text.nav.map((label, index) => {
      const Icon = navIcons[index];
      const active = (index === 0 && page === "dashboard") || (index === 1 && page === "sales");
      const style = `flex min-h-10 w-full items-center gap-3 border-l-2 px-3 text-left font-body text-sm transition-all duration-300 hover:bg-white hover:text-[#0d0d0d] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] focus-visible:bg-white focus-visible:text-[#0d0d0d] focus-visible:shadow-[0_0_30px_rgba(212,175,55,0.4)] ${active ? "border-primary bg-primary/10 font-semibold text-primary" : "border-transparent text-text-dim"}`;
      return <li key={label}>{index < 2 ? <Link href={`/backoffice/${locale}${index === 1 ? "/sales" : ""}`} aria-current={active ? "page" : undefined} className={style}><Icon className="h-5 w-5 shrink-0" />{label}</Link> : <button type="button" aria-disabled="true" aria-label={`${label} — ${text.soon}`} title={text.soon} className={`${style} cursor-not-allowed`}><Icon className="h-5 w-5 shrink-0" />{label}</button>}</li>;
    })}</ul>
  </nav>;
}

export function BackofficeDashboard({ locale, data = sampleData, page = "dashboard" }: { locale: Locale; data?: DashboardData; page?: "dashboard" | "sales" }) {
  const text = copy[locale];
  const [period, setPeriod] = useState(1);
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  const labels = [text.dayLabels, text.weekLabels, text.monthLabels][period];
  const colors = ["bg-primary", "bg-electric-blue", "bg-[#a9bb93]"];
  const metrics = ["1.245,00 €", "2.480", "18", "32", "24"];

  return <div className="min-h-screen bg-background text-foreground">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:p-3 focus:text-background">{locale === "es" ? "Saltar al contenido principal" : "Skip to main content"}</a>
    <div className="mx-auto min-h-screen max-w-[1920px] lg:flex">
      <aside className="hidden w-60 shrink-0 border-r border-white/10 bg-[#101010] px-4 py-6 lg:block">
        <Link href={`${webOrigin}/${locale}`} className="mb-10 block px-3 font-display text-lg font-bold text-white">3D <span className="text-primary">CosProps</span><span className="mt-1 block font-label text-[10px] font-normal uppercase text-text-dim">Backoffice</span></Link>
        <Navigation locale={locale} page={page} />
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex min-h-16 items-center justify-between gap-3 border-b border-white/10 bg-surface px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3"><span className="font-display text-sm font-bold text-white lg:hidden">3D <span className="text-primary">CosProps</span></span><span className="hidden font-label text-[10px] uppercase text-text-dim sm:block">{text.overview}</span></div>
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <nav aria-label={locale === "es" ? "Idioma" : "Language"} className="flex items-center gap-1 font-label text-[11px] uppercase">
              <Link href={`/backoffice/en${page === "sales" ? "/sales" : ""}`} aria-label="Switch to English" aria-current={locale === "en" ? "true" : undefined} className={`transition-colors ${locale === "en" ? "text-[#d4af37]" : "text-text-dim hover:text-[#d4af37]"}`}>EN</Link>
              <span aria-hidden="true" className="text-text-dim/30">|</span>
              <Link href={`/backoffice/es${page === "sales" ? "/sales" : ""}`} aria-label="Cambiar a Español" aria-current={locale === "es" ? "true" : undefined} className={`transition-colors ${locale === "es" ? "text-[#d4af37]" : "text-text-dim hover:text-[#d4af37]"}`}>ES</Link>
            </nav>
            <Link href={`${webOrigin}/${locale}/profile`} className="inline-flex min-h-10 items-center gap-2 font-label text-xs text-foreground transition-colors hover:text-primary"><ProfileIcon className="h-6 w-6 text-primary" />{text.profile}</Link>
          </div>
        </header>
        <details className="border-b border-white/10 bg-surface px-4 py-3 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-3 font-label text-xs uppercase text-primary transition-colors duration-300 hover:text-white"><HamburgerIcon className="h-4 w-4" />{text.menu}</summary>
          <div className="pt-5"><Navigation locale={locale} page={page} /></div>
        </details>
        <main id="main-content" className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2"><p className="font-label text-[10px] uppercase text-primary">3D CosProps / Backoffice</p><p className="font-label text-[10px] uppercase text-text-dim">{text.preview}</p></div>
          {page === "sales" ? <SalesContent locale={locale} /> : <>
          <section className="rounded-lg border border-white/10 bg-surface-grey p-5 transition-colors duration-500 hover:border-primary/50 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-6"><div><p className="font-label text-[10px] uppercase text-primary">{text.overview}</p><h1 className="mt-2 font-display text-3xl font-semibold text-white">{text.dashboard}</h1><p className="mt-2 text-sm text-text-dim">{text.welcome}</p></div><span className="font-label text-[10px] uppercase text-text-dim">{text.actions}</span></div>
            <div className="mt-6 grid grid-cols-2 gap-2 xl:grid-cols-4">{text.shortcuts.map((label, index) => { const Icon = shortcutIcons[index]; return <button key={label} type="button" aria-disabled="true" aria-label={`${label} — ${text.soon}`} title={text.soon} className="group flex min-h-12 cursor-not-allowed items-center gap-3 border border-white/20 bg-white/5 px-3 py-2 text-left text-xs text-white transition-all duration-300 hover:bg-white hover:text-[#0d0d0d] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] focus-visible:bg-white focus-visible:text-[#0d0d0d] focus-visible:shadow-[0_0_30px_rgba(212,175,55,0.4)] sm:text-sm"><Icon className="h-5 w-5 shrink-0 text-primary transition-colors duration-300 group-hover:text-[#0d0d0d] group-focus-visible:text-[#0d0d0d]" />{label}</button>; })}</div>
          </section>
          <section aria-label={text.metrics.join(", ")} className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-5">{text.metrics.map((label, index) => <div key={label} className="relative min-w-0 overflow-hidden rounded-lg border border-white/10 bg-surface-grey p-4 transition-all duration-500 hover:border-primary/50 after:pointer-events-none after:absolute after:inset-0 after:bg-gradient-to-br after:from-primary/5 after:to-transparent after:opacity-0 after:transition-opacity after:duration-500 hover:after:opacity-100"><p className="min-h-8 font-label text-[10px] uppercase leading-4 text-text-dim">{label}</p><p className="mt-3 break-words font-display text-xl font-semibold text-white">{metrics[index]}</p><p className="mt-2 font-label text-[10px] uppercase text-primary">{text.example}</p></div>)}</section>
          <section aria-labelledby="sales-chart-title" className="mt-6 rounded-lg border border-white/10 bg-surface-grey p-5 transition-colors duration-500 hover:border-primary/50 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="font-label text-[10px] uppercase text-primary">01 / {text.overview}</p><h2 id="sales-chart-title" className="mt-2 font-display text-xl font-semibold text-white">{text.chart}</h2><p className="mt-1 text-sm text-text-dim">{text.chartSubtitle} · {text.example}</p></div><div role="group" aria-label={text.chart} className="flex border border-white/10 bg-black/20 p-1">{text.periods.map((label, index) => <button key={label} type="button" aria-pressed={period === index} onClick={() => setPeriod(index)} className={`min-h-9 px-3 font-label text-[10px] uppercase transition-all duration-300 hover:bg-white hover:text-background hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] ${period === index ? "bg-primary text-background" : "text-text-dim"}`}>{label}</button>)}</div></div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">{text.categories.map((label, index) => <span key={label} className="inline-flex items-center gap-2 text-xs text-text-dim"><span className={`h-2 w-2 ${colors[index]}`} />{label}</span>)}</div>
            <div className="mt-6 overflow-x-auto"><div className={`flex gap-3 ${period === 2 ? "min-w-[400px]" : "min-w-0"}`}><div aria-hidden="true" className="flex h-[180px] flex-col justify-between font-label text-[9px] text-text-dim"><span>1.000 €</span><span>500 €</span><span>0 €</span></div><div className="flex h-52 min-w-0 flex-1 items-end gap-2 border-b border-white/15 sm:gap-4" role="img" aria-label={`${text.chart}: ${text.periods[period]} · ${text.example}`}>{chartData[period].map((values, index) => <div key={labels[index]} title={`${labels[index]}: ${values.reduce((sum, value) => sum + value, 0) * 10} €`} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"><div className="flex w-full max-w-12 flex-col-reverse" style={{ height: `${values.reduce((sum, value) => sum + value, 0) * 0.85}%` }} aria-hidden="true">{values.map((value, category) => <div key={category} className={colors[category]} style={{ flex: value }} />)}</div><span className="h-5 whitespace-nowrap font-label text-[9px] text-text-dim">{labels[index]}</span></div>)}</div></div></div>
            <ul className="sr-only">{chartData[period].map((values, index) => <li key={labels[index]}>{labels[index]}: {values.map((value, category) => `${text.categories[category]} ${value * 10} €`).join(", ")}</li>)}</ul>
          </section>
          <section aria-labelledby="recent-sales-title" className="mt-6 rounded-lg border border-white/10 bg-surface-grey p-5 transition-colors duration-500 hover:border-primary/50 sm:p-6"><p className="font-label text-[10px] uppercase text-primary">02 / {text.salesSubtitle}</p><h2 id="recent-sales-title" className="mt-2 font-display text-xl font-semibold text-white">{text.sales}</h2><Entries entries={data.sales} locale={locale} empty={text.emptySales} status={text.preparing} customer={text.customer} /></section>
          <section aria-labelledby="commissions-title" className="mt-6 rounded-lg border border-white/10 bg-surface-grey p-5 transition-colors duration-500 hover:border-primary/50 sm:p-6"><p className="font-label text-[10px] uppercase text-primary">03 / {text.commissionsSubtitle}</p><h2 id="commissions-title" className="mt-2 font-display text-xl font-semibold text-white">{text.commissions}</h2><Entries entries={data.commissions} locale={locale} empty={text.emptyCommissions} status={text.review} customer={text.customer} /></section>
          </>}
        </main>
      </div>
    </div>
  </div>;
}

function Entries({ entries, locale, empty, status, customer }: { entries: Entry[]; locale: Locale; empty: string; status: string; customer: string }) {
  if (entries.length === 0) return <p className="mt-5 border-t border-white/10 py-6 text-sm text-text-dim">{empty}</p>;
  return <ul className="mt-5 divide-y divide-white/10 border-t border-white/10">{entries.map((entry) => <li key={entry.id} className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-4"><div className="min-w-0"><p className="font-display text-sm font-semibold text-white">{entry.title[locale]}</p><p className="mt-1 font-label text-[10px] text-text-dim">{entry.id} · {customer} · {entry.date}</p></div><div className="flex flex-wrap items-center gap-4"><span className="border border-primary/25 px-2 py-1 font-label text-[10px] text-primary">{status}</span>{entry.amount && <span className="font-display text-sm font-semibold text-white">{entry.amount}</span>}</div></li>)}</ul>;
}