import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import OrderList from "../components/OrderList";

test("renders order list", () => {
  const orders = [
    {
      id: 1,
      customer: "Rahul",
      item: "Coffee"
    }
  ];

  render(
    <BrowserRouter>
      <OrderList
        orders={orders}
        completeOrder={() => {}}
      />
    </BrowserRouter>
  );

  expect(
    screen.getByText("Rahul")
  ).toBeInTheDocument();
});