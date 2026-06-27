import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Orders from "../pages/Orders";

test("order page renders", () => {
  render(
    <BrowserRouter>
      <Orders />
    </BrowserRouter>
  );

  expect(
    screen.getByText("Add Order")
  ).toBeInTheDocument();
});