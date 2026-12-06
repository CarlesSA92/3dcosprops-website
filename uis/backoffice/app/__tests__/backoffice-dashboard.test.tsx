import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { BackofficeDashboard } from "../components/backoffice-dashboard";

describe("BackofficeDashboard", () => {
  it("renders the Spanish preview and changes the chart period", () => {
    render(<BackofficeDashboard locale="es" />);
    expect(screen.getByRole("heading", { name: "Panel de control" })).toBeInTheDocument();
    expect(screen.getByText("Vista previa · Datos de ejemplo")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Mi perfil" })).toHaveAttribute("href", "http://localhost:3000/es/profile");
    expect(screen.getByRole("link", { name: "Switch to English" })).toHaveAttribute("href", "/backoffice/en");
    expect(screen.getByRole("link", { name: "Cambiar a Español" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Nuevo producto — Próximamente" })).toHaveAttribute("aria-disabled", "true");
    expect(screen.getAllByRole("button", { name: "Ventas — Próximamente", hidden: true })[0]).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("button", { name: "Mes" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Año" }));
    expect(screen.getByRole("button", { name: "Año" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("img", { name: "Evolución de ventas: Año · Ejemplo" })).toBeInTheDocument();
    expect(screen.getByText("Dic")).toBeInTheDocument();
  });

  it("shows independent empty states in English", () => {
    render(<BackofficeDashboard locale="en" data={{ sales: [], commissions: [] }} />);
    expect(screen.getByText("No recent sales.")).toBeInTheDocument();
    expect(screen.getByText("No commissions awaiting review.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "My profile" })).toHaveAttribute("href", "http://localhost:3000/en/profile");
    expect(screen.getByRole("link", { name: "Switch to English" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("link", { name: "Cambiar a Español" })).toHaveAttribute("href", "/backoffice/es");
    expect(screen.getByRole("heading", { name: "Dashboard" })).toBeInTheDocument();
  });
});