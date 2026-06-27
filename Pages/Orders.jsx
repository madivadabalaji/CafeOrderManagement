import { useContext, useEffect, useState } from "react";
import { CafeContext } from "../context/CafeContext";
import OrderForm from "../components/OrderForm";
import SearchBar from "../components/SearchBar";
import OrderList from "../components/OrderList";

const Orders = () => {
  const { orders, setOrders } = useContext(CafeContext);

  const [search, setSearch] = useState("");

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("orders")
    );

    if (data) {
      setOrders(data);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  const addOrder = (customer, item) => {
    const newOrder = {
      id: Date.now(),
      customer,
      item,
    };

    setOrders([...orders, newOrder]);
  };

  const completeOrder = (id) => {
    setOrders(
      orders.filter(
        (order) => order.id !== id
      )
    );
  };

  const filteredOrders =
    orders.filter((order) =>
      order.customer
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5ebe0",
        padding: "20px",
      }}
    >
      <h1 style={{ color: "#6f4e37" }}>
        ☕ Cafe Order Management
      </h1>

      <OrderForm addOrder={addOrder} />

      <div style={{ marginTop: "15px" }}>
        <SearchBar setSearch={setSearch} />
      </div>

      <div style={{ marginTop: "20px" }}>
        <OrderList
          orders={filteredOrders}
          completeOrder={completeOrder}
        />
      </div>
    </div>
  );
};

export default Orders;