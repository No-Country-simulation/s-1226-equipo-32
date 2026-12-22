import { quantiaApi } from "@/store/api/quantiaApi";
import type { AuthUser } from "@/store/slices/authSlice";

export interface LoginRequest {
  correo: string;
  contrasena: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

/** Endpoint de autenticación JWT (inyectado al API base de RTK Query). */
export const authApi = quantiaApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({ url: "/api/v1/auth/login", method: "POST", body }),
    }),
  }),
});

export const { useLoginMutation } = authApi;
