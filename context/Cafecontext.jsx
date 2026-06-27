import { createContext, useState } from "react";

export const CafeContext = createContext();

const CafeProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  return (
    <CafeContext.Provider
      value={{ orders, setOrders }}
    >
      {children}
    </CafeContext.Provider>
  );
};

export default CafeProvider;