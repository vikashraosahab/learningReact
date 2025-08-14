import {useContext} from "react";
import ThemeProvider from "./ThemeProver";

export default function Home (){
    const provider = useContext(ThemeProvider)
    const {theme} = provider;
    return (
        <div>
            {theme === 'dark' ? "Dark Mode" : "LIght Mode"}
        </div>
    )
}