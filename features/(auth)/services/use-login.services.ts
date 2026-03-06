import { useState } from "react";
import { toast } from "sonner";
// Commented out API integration
// import { instance } from "@/config/instance";
// import { LoginData } from "@/types/login-response";
// import { API } from "@/config/api";
import { useAuthStore } from "@/stores/auth-store";

interface Credentials {
  email: string;
  password: string;
  role: string;
}

// Static credentials
const STATIC_CREDENTIALS = {
  email: "admin@devstree.in",
  password: "Test@123",
};

export const useLogin = () => {
  const [isLoading, setisLoading] = useState(false);
  const { setAuth } = useAuthStore();

  const user = async (credentials: Credentials, onSuccess?: () => void) => {
    setisLoading(true);

    try {
      // Commented out API call
      // const response = await instance.post<LoginData>(API.auth.login, {
      //   email: credentials.email,
      //   password: credentials.password,
      //   role:credentials.role,
      // });

      // Static login logic
      await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API delay

      if (
        credentials.email === STATIC_CREDENTIALS.email &&
        credentials.password === STATIC_CREDENTIALS.password
      ) {
        // Simulate successful login
        const mockToken = "static-access-token-12345";

        document.cookie = `accessToken=${mockToken}; path=/; max-age=86400; Secure; SameSite=Strict`;

        setAuth(
          {
            user_id: "admin_id",
            first_name: "Admin",
            last_name: "User",
            email: credentials.email,
            role: {
              name: "admin",
            },
          },
          mockToken,
        );

        toast.success("Login Successful");

        if (onSuccess) onSuccess();
      } else {
        throw new Error(
          "Invalid Credentials. Use admin@devstree.in / Test@123",
        );
      }
    } catch (error: any) {
      console.error("Login Catch Error:", error);
      const msg =
        typeof error === "string"
          ? error
          : error.message || "Invalid Credentials";
      toast.error(msg);
    } finally {
      setisLoading(false);
    }
  };

  return { user, isPending: isLoading };
};
