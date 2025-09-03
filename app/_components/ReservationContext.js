"use client";

import { createContext, useContext, useState } from "react";

const ReservationContext = createContext();

export default function ReservationProvider({ children }) {
  const [range, setRange] = useState({ from: undefined, to: undefined });
  return (
    <ReservationContext.Provider value={{ range, setRange }}>
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const context = useContext(ReservationContext);
  if (!context) throw new Error("Context was used outside provider");
  return context;
}
