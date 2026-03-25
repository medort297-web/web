import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthSession } from "@/lib/mock-api";
import {
  clearStoredSession,
  readStoredSession,
  saveStoredSession,
} from "./authStorage";

export interface AuthState {
  session: AuthSession | null;
}

const initialState: AuthState = {
  session: readStoredSession(),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<AuthSession>) {
      state.session = action.payload;
      saveStoredSession(action.payload);
    },
    clearSession(state) {
      state.session = null;
      clearStoredSession();
    },
  },
});

export const { setSession, clearSession } = authSlice.actions;
export default authSlice.reducer;
