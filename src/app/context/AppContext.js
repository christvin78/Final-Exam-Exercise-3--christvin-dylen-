"use client";
import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  return (
    <AppContext.Provider value={{ theme, setTheme, selectedDepartment, setSelectedDepartment }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
