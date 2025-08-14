import { useRef } from "react";

function MyComponent() {
  const inputRef = useRef(null); // create a ref
  const val = useRef(0)
  const focusInput = () => {
    inputRef.current.focus(); // access the DOM node directly
    val.current += 1
    console.log(val.current)
  };
  
  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus the input</button>
    </div>
  );
}

export default MyComponent;

