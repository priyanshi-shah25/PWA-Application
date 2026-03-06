import Cookies from "js-cookie";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  avatar?: string;
  role: {
    name: string;
  };
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: Cookies.get("accessToken") || null,
      isAuthenticated: !!Cookies.get("accessToken"),
      setAuth: (user, token) => {
        Cookies.set("accessToken", token, { expires: 7 });
        set({ user, accessToken: token, isAuthenticated: true });
      },
      clearAuth: () => {
        Cookies.remove("accessToken");
        set({ user: null, accessToken: null, isAuthenticated: false });
      },
    }),
    {
      name: "auth-storage",
    },
  ),
);
