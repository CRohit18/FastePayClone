import axiosClient from "../../../api/axiosClient";
import type { UserFormValues, UserRecord } from "../types";

type ApiUser = {
  _id: string;
  fullName: string;
  email: string;
  mobile: string;
  projects: string[];
  budget: string[];
  createdAt?: string;
  updatedAt?: string;
};

export interface UserListParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface UserListResponse {
  success: boolean;
  users: ApiUser[];
  total: number;
  page: number;
  limit: number;
}

export type UserListResult = Omit<UserListResponse, "users"> & {
  users: UserRecord[];
};

export interface SingleUserResponse {
  success: boolean;
  message: string;
  data: ApiUser;
}

export interface MutateUserResponse {
  success: boolean;
  message: string;
  data: ApiUser | Record<string, never>;
}

const mapApiUser = (user: ApiUser): UserRecord => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  mobile: user.mobile,
  projects: user.projects ?? [],
  budget: user.budget ?? [],
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const buildCreatePayload = (values: UserFormValues) => ({
  fullName: values.fullName,
  email: values.email,
  mobile: values.mobile,
  password: values.password,
  securePin: values.securePin,
  projects: values.projects,
  budget: values.budget,
});

const buildUpdatePayload = (values: UserFormValues) => ({
  fullName: values.fullName,
  email: values.email,
  mobile: values.mobile,
  ...(values.password ? { password: values.password } : {}),
  ...(values.securePin ? { securePin: values.securePin } : {}),
  projects: values.projects,
  budget: values.budget,
});

export const fetchUsers = async (
  params: UserListParams,
): Promise<UserListResult> => {
  const response = await axiosClient.get<UserListResponse>("/users", {
    params,
  });

  return {
    ...response.data,
    users: response.data.users.map(mapApiUser),
  };
};

export const fetchUserById = async (id: string): Promise<UserRecord> => {
  const response = await axiosClient.get<SingleUserResponse>(`/users/${id}`);
  return mapApiUser(response.data.data);
};

export const createUser = async (values: UserFormValues): Promise<UserRecord> => {
  const response = await axiosClient.post<MutateUserResponse>("/users", buildCreatePayload(values));
  return mapApiUser(response.data.data as ApiUser);
};

export const updateUser = async (
  id: string,
  values: UserFormValues,
): Promise<UserRecord> => {
  const response = await axiosClient.put<MutateUserResponse>(
    `/users/${id}`,
    buildUpdatePayload(values),
  );
  return mapApiUser(response.data.data as ApiUser);
};

export const removeUser = async (id: string): Promise<void> => {
  await axiosClient.delete(`/users/${id}`);
};
