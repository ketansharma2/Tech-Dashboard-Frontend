"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";
import { validateUser } from "@/store/slices/authSlice";
import { setAccessToken, getAccessToken } from "@/lib/axios";
import Cookies from "js-cookie";

function AuthInitializer({ children }: { children: React.ReactNode }) {
  const [isInitializing, setIsInitializing] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      if (isInitializing) return; // Prevent multiple simultaneous initializations
      
      // Don't run auth initialization on auth pages
      if (typeof window !== "undefined" && window.location.pathname.startsWith("/auth/")) {
        return;
      }
      
      const refreshToken = Cookies.get("refreshToken");
      const currentAccessToken = getAccessToken();

      if (refreshToken && !currentAccessToken) {
        setIsInitializing(true);
        try {
          // First refresh the access token
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/auth/refresh`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ refreshToken }),
          });

          if (response.ok) {
            const data = await response.json();
            setAccessToken(data.accessToken);
            Cookies.set("refreshToken", data.refreshToken, {
              secure: process.env.NODE_ENV === "production",
              sameSite: "strict",
              expires: 7,
            });
            
            // Now validate user with new access token
            await store.dispatch(validateUser()).unwrap();
          } else {
            throw new Error("Token refresh failed");
          }
        } catch (error) {
          console.error("Failed to validate user session:", error);
          // Only remove tokens if it's a genuine error, not just a network issue
          if (error instanceof Error && !error.message.includes("fetch")) {
            Cookies.remove("refreshToken");
            setAccessToken(null);
          }
        } finally {
          setIsInitializing(false);
        }
      }
    };

    initAuth();
  }, [isInitializing]);

  return <>{children}</>;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthInitializer>{children}</AuthInitializer>
    </Provider>
  );
}
