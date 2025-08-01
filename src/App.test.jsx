import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import App from "./App";

describe("Pruebas del App", () => {
  beforeEach(() => {
    render(<App />);
  });

  it("Debe aparecer unos textos en pantalla", () => {
    expect(screen.getByText(/Get Things Done !/i)).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("What is the task today ?")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Add todo/i })
    ).toBeInTheDocument();
  });

  it("Debe mostrar 3 tareas y sus titulos", async () => {
    const lista = await screen.findAllByRole("listitem");
    expect(lista).toHaveLength(3);
    expect(screen.getByText(/Bring coffee/i)).toBeInTheDocument();
    expect(screen.getByText(/Focus on javascript/i)).toBeInTheDocument();
    expect(screen.getByText(/Learn to cook/i)).toBeInTheDocument();
  });

  it("Debe realizar una inserccion llamada ideas", async () => {
    const input = screen.getByPlaceholderText("What is the task today ?");
    const button = screen.getByRole("button", { name: /Add todo/i });

    fireEvent.change(input, { target: { value: "ideas" } });
    fireEvent.click(button);

    const nuevaTarea = await screen.findByText("ideas");
    expect(nuevaTarea).toBeInTheDocument();
  });
});
