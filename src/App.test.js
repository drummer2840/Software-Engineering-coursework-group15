import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows the chat and links to Luca's other pages", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: "Chat with Houdini" })).toBeTruthy();
  expect(screen.getByRole("textbox", { name: "Your question" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "About" }).getAttribute("href")).toBe("/about");
  expect(screen.getByRole("link", { name: "Gallery" }).getAttribute("href")).toBe("/gallery");
});
