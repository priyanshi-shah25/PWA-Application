export interface Permission {
  name: string;
  children: {name:string}[];
}

export interface Role {
  name: string;
}

export interface User {
  user_id: string;
  name: string;
  email: string;
  role: string;
}

export interface LoginData {
  access_token: string;
  expires_in: string;
  permissions: Permission[];
  email: string;
  name: string;
  role: Role;
}

export interface ApiResponse<T> {
  statusCode: number;
  error: boolean;
  message?: string;
  data: T;
}