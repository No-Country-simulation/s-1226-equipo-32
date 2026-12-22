import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  /** Identificador único del usuario: aísla todos los datos del backend. */
  userId: string;
  nombre: string;
  correo: string;
}

interface AuthState {
  /** JWT en memoria (nunca en localStorage / sessionStorage). */
  token: string | null;
  user: AuthUser | null;
  status: "idle" | "authenticating" | "authenticated";
}

const initialState: AuthState = {
  token: null,
  user: null,
  status: "idle",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; user: AuthUser }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.status = "authenticated";
    },
    clearCredentials(state) {
      state.token = null;
      state.user = null;
      state.status = "idle";
    },
  },
});

export const { setCredentials, clearCredentials } = authSlice.actions;
export default authSlice.reducer;
