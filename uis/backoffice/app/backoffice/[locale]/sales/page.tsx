import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackofficeDashboard } from "../../../components/backoffice-dashboard";
import { isLocale, locales } from "../../../i18n";

export const metadata: Metadata = {
  title: "Sales | Backoffice | 3D CosProps",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function SalesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <BackofficeDashboard locale={locale} page="sales" />;
}