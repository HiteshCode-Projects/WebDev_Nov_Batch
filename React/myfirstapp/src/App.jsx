import React from "react";
import AddToCart from "./AddtoCart";
import Navbar from "./Navbar";

function App(){
  //JS Code

  let username = "John"

  function greeting(){
    alert('Good Evening')
  }


  return(
    //HTML Code
     <div>
      <Navbar />

      <h1>Welcome To React</h1>
       <AddToCart  /> 
      <p>This is Example React</p>

      <h2>Hello guys My Name is {username}    </h2>

      <button onClick={greeting}>Greet</button>
      
      <AddToCart  /> 
       {/* //Calling The Function inside HTML Tag */}
      <AddToCart  /> 
      <AddToCart  /> 
      <AddToCart  /> 

     </div>
  )


}

export default App