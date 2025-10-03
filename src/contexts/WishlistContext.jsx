import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

const WishlistContext = createContext();

// eslint-disable-next-line
export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
};

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem("wishlistItems") || "[]")); }
    catch { return new Set(); }
  });

  useEffect(() => localStorage.setItem("wishlistItems", JSON.stringify([...wishlist])), [wishlist]);

  const toggle = useCallback(id => setWishlist(prev => {
    const s = new Set(prev);
    s.has(id) ? s.delete(id) : s.add(id);
    return s;
  }), []);

  const add = useCallback(id => setWishlist(prev => {
    const s = new Set(prev);
    s.add(id);
    return s;
  }), []);

  const remove = useCallback(id => setWishlist(prev => {
    const s = new Set(prev);
    s.delete(id);
    return s;
  }), []);

  const clear = useCallback(() => setWishlist(new Set()), []);

  const value = useMemo(() => ({
    wishlist,
    toggleWishlist: toggle,
    addToWishlist: add,
    removeFromWishlist: remove,
    clearWishlist: clear,
    getWishlistItems: () => [...wishlist],
    isInWishlist: id => wishlist.has(id),
    wishlistCount: wishlist.size,
  }), [wishlist, toggle, add, remove, clear]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};