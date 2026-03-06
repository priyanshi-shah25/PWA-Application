import type { Metadata } from "next";
import { Toaster } from "sonner";

export const metadata: Metadata = {
   description: "Sign in to your account or create a new one",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Toaster richColors position="top-right" />
      {children}
    </div>
  );
}
