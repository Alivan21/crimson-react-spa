import z from "zod";
import type { TSuccessResponse } from "@/common/types/base-response";

const registerSchema = z
  .object({
    name: z.string().min(1),
    email: z.email(),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

type TRegisterRequest = z.infer<typeof registerSchema>;
type TLoginRequest = z.infer<typeof loginSchema>;
type TLoginPayload = TLoginRequest & { rememberMe: boolean };

type TUserItem = {
  id: string;
  email: string;
  name: string;
  roles: Array<string>;
};

type TAuthResponseData = {
  user: TUserItem;
};

type TRegisterResponse = TSuccessResponse<TAuthResponseData>;

type TLoginResponse = TSuccessResponse<TAuthResponseData>;

type TLogoutResponse = TSuccessResponse<{
  success: boolean;
}>;

type TCurrentUserResponse = TSuccessResponse<TUserItem>;

export {
  registerSchema,
  loginSchema,
  type TRegisterRequest,
  type TLoginRequest,
  type TLoginPayload,
  type TUserItem,
  type TRegisterResponse,
  type TLoginResponse,
  type TLogoutResponse,
  type TCurrentUserResponse,
};
