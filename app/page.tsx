"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { useAppSelector } from "@/hooks/useAppSelector";
import { getRoleRedirect } from "@/config/roleConfig";

export default function Home() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    // Wait for auth state to be determined
    if (isLoading) return;

    // If not authenticated, redirect to login
    if (!isAuthenticated || !user) {
      router.replace("/auth/login");
      return;
    }

    // If authenticated with role, redirect to role-specific dashboard
    if (user.role && !isRedirecting) {
      setIsRedirecting(true);
      const dashboardPath = getRoleRedirect(user.role);
      router.replace(dashboardPath);
    }
  }, [isAuthenticated, isLoading, user, router, isRedirecting]);

  // Show loading state while determining redirect
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center space-y-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">
          {isLoading ? "Loading..." : "Redirecting to your dashboard..."}
        </p>
      </div>
    </div>
  );
}
