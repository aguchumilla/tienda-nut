import { useState } from "react";
import { SearchContext } from "./searchContext";

export function SearchProvider({ children }) {
  const [busqueda, setBusqueda] = useState("");

  return (
    <SearchContext.Provider value={{ busqueda, setBusqueda }}>
      {children}
    </SearchContext.Provider>
  );
}
