import ThemeProvider from "./ThemeProver";
import { useContext } from "react";
export  function UseTheme () {
    return useContext(ThemeProvider)
}