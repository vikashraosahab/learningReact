// MAIN FILE THAT RENDER REACT COMPONENTS TO THE INDEX.HTML FILE 
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from './App'
import "./index.css"
// SET THE PATH OF THE INDEX FILE ROOT ELEMENT 
const path = document.getElementById("root") // HTML ROOT ELEMENT TAG 
const root = createRoot(path) // DEFINE HTML ELEMENT WHERE A REACT COMPONENTS WILL BE RENDERED 
root.render( // RENDER METHOD RENDER REACT COMPOENET IN THE HTML THAT ARE CREATED ROOT HTML ELEMENT 
    <StrictMode> { /*TAG THAT MAKE DEVELOPERS TO FIND OUT BUGS AND ERROR DURING DEVELOPMENT */}
      <App />
    </StrictMode>
)