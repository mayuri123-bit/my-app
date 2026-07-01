//state example
import {useState} from "react";

export default function State() {
    const[count, setcount] = useState(0);
   return( 
   <>
      <h1>Count: {count}</h1>
    <button onClick={() => setcount(count + 1)}>
      button</button>
   </>
 );
}
    
