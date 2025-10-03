import { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext();
// eslint-disable-next-line
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD": {
      const exist = state.find(i => i.id === action.p.id);
      return exist
        ? state.map(i => i.id === action.p.id ? { ...i, quantity: i.quantity + (action.q || 1) } : i)
        : [...state, { ...action.p, quantity: action.q || 1 }];
    }
    case "UPDATE":
      return state.map(i => i.id === action.p.id ? { ...i, quantity: action.q } : i).filter(i => i.quantity > 0);
    case "REMOVE":
      return state.filter(i => i.id !== action.p.id);
    case "CLEAR":
      return [];
    case "SET":
      return action.payload || [];
    default: return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(reducer, [], () => {
    try { return JSON.parse(localStorage.getItem("cartItems")) || []; } catch { return []; }
  });

  useEffect(() => { localStorage.setItem("cartItems", JSON.stringify(cart)); }, [cart]);

  useEffect(() => {
    const sync = e => e.key === "cartItems" && dispatch({ type: "SET", payload: JSON.parse(e.newValue || "[]") });
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems: cart,
      addToCart: (p, q) => dispatch({ type: "ADD", p, q }),
      updateQuantity: (p, q) => dispatch({ type: "UPDATE", p, q }),
      removeFromCart: (p) => dispatch({ type: "REMOVE", p }),
      clearCart: () => dispatch({ type: "CLEAR" }),
      cartCount,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
