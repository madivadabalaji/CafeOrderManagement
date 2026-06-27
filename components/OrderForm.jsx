import { useState } from "react";

const OrderForm = ({ addOrder }) => {
  const [customer, setCustomer] = useState("");
  const [item, setItem] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (customer === "" || item === "") {
      alert("Fill all fields");
      return;
    }

    addOrder(customer, item);

    setCustomer("");
    setItem("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h2 style={{ color: "#6f4e37" }}>
        Add Order
      </h2>

      <input
        type="text"
        placeholder="Customer Name"
        value={customer}
        onChange={(e) => setCustomer(e.target.value)}
      />

      <input
        type="text"
        placeholder="Food Item"
        value={item}
        onChange={(e) => setItem(e.target.value)}
        style={{ marginLeft: "10px" }}
      />

      <button
        style={{
          marginLeft: "10px",
          background: "#6f4e37",
          color: "white",
          border: "none",
          padding: "8px 15px",
        }}
      >
        Add Order
      </button>
    </form>
  );
};

export default OrderForm;