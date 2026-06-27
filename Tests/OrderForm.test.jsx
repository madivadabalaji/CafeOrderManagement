import { render, screen } from "@testing-library/react";
import OrderForm from "../components/OrderForm";

test("renders order form", () => {
  render(<OrderForm addOrder={() => {}} />);

  expect(
    screen.getByText("Add Order")
  ).toBeInTheDocument();
});