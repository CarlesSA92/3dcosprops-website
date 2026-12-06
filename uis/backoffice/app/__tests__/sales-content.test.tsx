import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SalesContent } from "../components/sales-content";

describe("SalesContent", () => {
  it("shows the overview and filters the order list", () => {
    render(<SalesContent locale="es" />);
    expect(screen.getByRole("heading", { name: "Productos más vendidos" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Productos con más interés" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Rendimiento del catálogo" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Todos los pedidos" }));
    expect(screen.getAllByRole("button", { name: /Ver detalles:/ })).toHaveLength(4);
    fireEvent.change(screen.getByLabelText("Buscar por pedido o cliente"), { target: { value: "Sam" } });
    expect(screen.getByText("PED-2026-0141")).toBeInTheDocument();
    expect(screen.queryByText("PED-2026-0142")).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Filtrar por estado"), { target: { value: "delivered" } });
    expect(screen.getByRole("status")).toHaveTextContent("No se han encontrado pedidos.");
  });

  it("supports switching tabs by keyboard in English", () => {
    render(<SalesContent locale="en" />);
    fireEvent.keyDown(screen.getByRole("tab", { name: "Overview" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "All orders" })).toHaveFocus();
    expect(screen.getByRole("heading", { name: "All orders" })).toBeInTheDocument();
  });
});