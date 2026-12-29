import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Moneda = "NIO" | "USD";
export type Horizonte = "Diario" | "Semanal" | "Quincenal" | "Mensual";

interface UiState {
  moneda: Moneda;
  horizonte: Horizonte;
}

const initialState: UiState = {
  moneda: "NIO",
  horizonte: "Mensual",
};

/** Estado exclusivamente de interfaz (no contiene datos del servidor). */
const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setMoneda(state, action: PayloadAction<Moneda>) {
      state.moneda = action.payload;
    },
    setHorizonte(state, action: PayloadAction<Horizonte>) {
      state.horizonte = action.payload;
    },
  },
});

export const { setMoneda, setHorizonte } = uiSlice.actions;
export default uiSlice.reducer;
