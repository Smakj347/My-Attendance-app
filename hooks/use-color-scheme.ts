import { useColorScheme as _useColorScheme } from "react-native";

/**
 * Wrap React Native's useColorScheme to always return 'light' or 'dark'
 */
export function useColorScheme(): "light" | "dark" {
  const scheme = _useColorScheme();
  return scheme === "dark" ? "dark" : "light";
}
