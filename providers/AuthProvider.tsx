"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";
import { validateUser } from "@/store/slices/authSlice";
import { setAccessToken, getAccessToken } from "@/lib/axios";
import Cookies from "js-cookie";

function AuthInitializer({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const initAuth = async () => {
      const refreshToken = Cookies.get("refreshToken");
      const currentAccessToken = getAccessToken();

      if (refreshToken && !currentAccessToken) {
        try {
          await store.dispatch(validateUser()).unwrap();
        } catch (error) {
          console.error("Failed to validate user session:", error);
          Cookies.remove("refreshToken");
          setAccessToken(null);
        }
      }
    };

    initAuth();
  }, []);

  return <>{children}</>;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthInitializer>{children}</AuthInitializer>
    </Provider>
  );
}
