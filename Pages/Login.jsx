import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (name === "") {
      alert("Enter Username");
      return;
    }

    localStorage.setItem("login", true);
    navigate("/orders");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5ebe0",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          width: "300px",
        }}
      >
        <h1 style={{ color: "#6f4e37", marginBottom: "20px" }}>
          ☕ Cafe Login
        </h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            border: "2px solid #d4a373",
            borderRadius: "5px",
          }}
        />

        <button
          style={{
            width: "100%",
            padding: "10px",
            background: "#6f4e37",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;