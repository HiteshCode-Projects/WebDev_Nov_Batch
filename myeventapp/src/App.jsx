import React, { useState } from "react";
import Button from 'react-bootstrap/Button';
import BasicExample from "./Card";
import AddButton from "./AddToCart";

function App(){

  const [text , setText] = useState("")

  return(
    <div>
      <button  onClick={()=> alert('Button Clicked')}  >Click Me</button>

      <input  onChange={ (e)=>   setText(e.target.value)  }  placeholder="Search Porduct" />
      <h3>You Typed : {text}   </h3>

       <Button variant="primary">Primary</Button>
        <Button variant="outline-danger">Danger</Button>

        <BasicExample />

        <AddButton />
    </div>
  )
}


export default App 