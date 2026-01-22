import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { ProductItem } from "./ProductItem.jsx";

vi.mock('./ProductItem.module.css', () => ({
  default: { item: 'item' }
}));

describe("ProductItem", () => {

  it("renders an undefined product without crashing", () => {
    render(<ProductItem product={null} />);

    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
    expect(screen.getByText("$undefined")).toBeInTheDocument();
  });

  it("renders product item props in screen succesfully", () => {
    const mockProductProps = { product :{ id: 1, name: "Books 1", price: "10.00", category: "books" }};
    
    render(<ProductItem {...mockProductProps} />);

    expect(screen.getByText("Books 1")).toBeInTheDocument();
    expect(screen.getByText("$10.00")).toBeInTheDocument();

    expect(screen.getByRole("listitem")).toHaveClass("item");
  });
});
