"use client";

import { RootState } from "@/app/store/store";
import { useRouter } from "next/navigation";
import React from "react";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  React.useEffect(() => {
    console.log(isAuthenticated, "isAuthenticated");
    if (!isAuthenticated) {
      // router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return <p className="text-center">Redirecting...</p>;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
