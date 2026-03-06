import axios, {AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { toast } from "sonner";
import { ApiResponse } from "@/types/login-response";


const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 50000,
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
});

// --- Request Interceptor ---
axiosInstance.interceptors.request.use(
  (config) => {
    // We try to get token from cookies with proxy, 

    if (typeof window !== "undefined") {
       const match = document.cookie.match(new RegExp('(^| )accessToken=([^;]+)'));
       const token = match ? match[2] : null;
       
       if (token) {
         config.headers.Authorization = `Bearer ${token}`;
       }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// --- Response Interceptor ---
axiosInstance.interceptors.response.use(
  (res: AxiosResponse<ApiResponse<any>>) => {
    if (res.data.statusCode === 401) {
      if (typeof window !== "undefined") {
        // Clear cookies and storage
        document.cookie = "accessToken=; path=/; max-age=0";
        localStorage.clear();
        window.location.href = "/login";
      }
    }
    return res;
  },
  async (error: AxiosError<ApiResponse<any>>) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || "Something went wrong";

    // Handle Token Expiry
    if (status === 401) {
      if (typeof window !== "undefined") {
        document.cookie = "accessToken=; path=/; max-age=0";
        localStorage.clear();
        window.location.href = "/login";
      }
    }
    
    return Promise.reject(message);
  }
);

class Instance {
  post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return axiosInstance.post<ApiResponse<T>>(url, data, config).then((res) => res.data);
  }

  get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return axiosInstance.get<ApiResponse<T>>(url, config).then((res) => res.data);
  }
  
  // Add put, patch, delete as needed...
}

export const instance = new Instance();