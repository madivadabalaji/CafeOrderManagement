import { useParams } from "react-router-dom";

const OrderDetails = () => {
  const { id } = useParams();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5ebe0",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h1 style={{ color: "#6f4e37" }}>
          Order Details
        </h1>

        <p>
          <strong>Order ID:</strong> {id}
        </p>
      </div>
    </div>
  );
};

export default OrderDetails;