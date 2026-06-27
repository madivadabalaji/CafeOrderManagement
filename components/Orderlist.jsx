import { Link } from "react-router-dom";

const OrderList = ({
  orders,
  completeOrder,
}) => {
  return (
    <div>
      <h2 style={{ color: "#6f4e37" }}>
        Orders
      </h2>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            background: "white",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px",
            borderLeft: "5px solid #d4a373",
          }}
        >
          <p>
            <strong>Name:</strong>{" "}
            {order.customer}
          </p>

          <p>
            <strong>Item:</strong>{" "}
            {order.item}
          </p>

          <div style={{ marginTop: "10px" }}>
            <button
              onClick={() =>
                completeOrder(order.id)
              }
              style={{
                background: "#dc2626",
                color: "white",
                border: "none",
                padding: "8px 12px",
                marginRight: "10px",
              }}
            >
              Complete
            </button>

            <Link
              to={`/orders/${order.id}`}
              style={{
                background: "#6f4e37",
                color: "white",
                padding: "8px 12px",
                textDecoration: "none",
              }}
            >
              View
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderList;