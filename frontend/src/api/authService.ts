import axiosClient from "./axiosClient";

export interface AuthUser {
  _id: string;
  fullName: string;
  email: string;
  mobile?: string;
  projects?: string[];
  budget?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  accessToken: string;
  user: AuthUser;
}

export interface RefreshResponse {
  success: boolean;
  accessToken: string;
}

export interface LogoutResponse {
  success: boolean;
  message: string;
  data: Record<string, unknown>;
}

export const login = async (payload: LoginPayload): Promise<LoginResponse> => {
  const response = await axiosClient.post<LoginResponse>(
    "/auth/login",
    payload,
  );
  return response.data;
};

export const refreshToken = async (): Promise<RefreshResponse> => {
  const response = await axiosClient.post<RefreshResponse>("/auth/refresh");
  return response.data;
};

export const logout = async (): Promise<LogoutResponse> => {
  const response = await axiosClient.post<LogoutResponse>("/auth/logout");
  return response.data;
};
