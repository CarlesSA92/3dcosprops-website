import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackofficeDashboard } from "../../components/backoffice-dashboard";
import { isLocale, locales } from "../../i18n";

type Props = { params: Promise<{ locale: string }> };

export const metadata: Metadata = {
  title: "Backoffice | 3D CosProps",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function BackofficePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <BackofficeDashboard locale={locale} />;
}