import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";

const renderPortfolio = () => render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
);

test("renders the portfolio introduction and main sections", () => {
  renderPortfolio();

  expect(screen.getByRole("heading", { name: /Yubraj Timilsina/i, level: 1 })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /selected projects/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /certificates/i })).toBeInTheDocument();
});

test("filters the project cards by category", () => {
  renderPortfolio();

  fireEvent.click(screen.getByRole("button", { name: "UI/UX" }));

  expect(screen.getByRole("heading", { name: "Food Ordering App" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Shopping Website" })).not.toBeInTheDocument();
});

test("persists the selected theme", () => {
  window.localStorage.clear();
  renderPortfolio();

  fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));

  expect(document.querySelector(".portfolio-app")).toHaveAttribute("id", "dark");
  expect(window.localStorage.getItem("portfolio-theme")).toBe("dark");
});
