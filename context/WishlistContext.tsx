import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Product } from '../types';
import { useAuth } from './AuthContext';

interface WishlistContextType {
  wishlist: string[]; // array of product ids
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

// In a real app, this would be synced with a backend. We'll use localStorage for persistence.
const getInitialWishlist = (userId: string | undefined): string[] => {
    if (!userId) return [];
    try {
        const item = window.localStorage.getItem(`wishlist_${userId}`);
        return item ? JSON.parse(item) : [];
    } catch (error) {
        console.error("Error reading wishlist from localStorage", error);
        return [];
    }
};

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const [wishlist, setWishlist] = useState<string[]>(() => getInitialWishlist(currentUser?.id));

  useEffect(() => {
    if (currentUser) {
        setWishlist(getInitialWishlist(currentUser.id));
    } else {
        setWishlist([]);
    }
  }, [currentUser]);
  
  useEffect(() => {
    if (currentUser?.id) {
        try {
            window.localStorage.setItem(`wishlist_${currentUser.id}`, JSON.stringify(wishlist));
        } catch (error) {
            console.error("Error writing wishlist to localStorage", error);
        }
    }
  }, [wishlist, currentUser?.id]);

  const addToWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) return prev;
      return [...prev, productId];
    });
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(id => id !== productId));
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };
  
  return (
    <WishlistContext.Provider value={{
      wishlist,
      addToWishlist,
      removeFromWishlist,
      isInWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
