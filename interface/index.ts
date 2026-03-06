export enum UserRole {
  ADMIN = "ADMIN",
  USER = "USER",
}

export interface ErrorResponse {
  message?: string;
  error?: string;
  errors?: string[] | Record<string, string[]>;
}

export interface EnhancedError extends Error {
  status?: number;
  statusCode?: number;
  code?: string;
  messageCode?: string;
  response?: {
    status?: number;
    data?: ErrorResponse;
  };
}
