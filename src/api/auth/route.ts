import { httpClient } from "@/libs/axios";
import type {
  TCurrentUserResponse,
  TLoginPayload,
  TLoginResponse,
  TLogoutResponse,
  TRegisterRequest,
  TRegisterResponse,
} from "./type";

async function register(payload: TRegisterRequest) {
  const response = await httpClient.post<TRegisterResponse>("/auth/register", payload);
  return response.data;
}

async function login(payload: TLoginPayload) {
  const response = await httpClient.post<TLoginResponse>("/auth/login", payload);
  return response.data;
}

async function logout() {
  const response = await httpClient.post<TLogoutResponse>("/auth/logout");
  return response.data;
}

async function getCurrentUser() {
  const response = await httpClient.get<TCurrentUserResponse>("/auth/me");
  return response.data;
}

export { register, login, logout, getCurrentUser };
