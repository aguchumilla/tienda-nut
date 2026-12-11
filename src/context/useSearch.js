import { useContext } from "react";
import { SearchContext } from "./searchContext";

export function useSearch() {
  const context = useContext(SearchContext);

  if (!context) {
    throw new Error("useSearch debe usarse dentro de SearchProvider");
  }

  return context;
}
