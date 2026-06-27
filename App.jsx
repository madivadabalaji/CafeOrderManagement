import { Routes, Route } from "react-router-dom";
import CafeProvider from "./context/CafeContext";

import Login from "./pages/Login";
import Orders from "./pages/Orders";
import CompletedOrders from "./pages/CompletedOrders";
import OrderDetails from "./pages/OrderDetails";

import ProtectedRoute from "./routes/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <CafeProvider>
      <ErrorBoundary>
        <div className="container">
          <Routes>
            <Route path="/" element={<Login />} />

            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              }
            />

            <Route
              path="/orders/completed"
              element={
                <ProtectedRoute>
                  <CompletedOrders />
                </ProtectedRoute>
              }
            />

            <Route
              path="/orders/:id"
              element={
                <ProtectedRoute>
                  <OrderDetails />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </ErrorBoundary>
    </CafeProvider>
  );
}

export default App;