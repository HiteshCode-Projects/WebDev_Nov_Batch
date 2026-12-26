// import React from "react";

// function App(){

//   let count = 0

//   function Increase(){
//     count++
//     console.log(count)
//   }

//   return(
//     <div>

//         <h2>Cart/Like/Count :  {count}   </h2>
//          <button onClick={Increase}> Increase</button>

//     </div>
//   )

// }

// export default App


//useState - Uodate the data nd screen as well
//Synatx - const [MainVaribale-Screen , setVariableName- Store Updated Value] = useState(Inital_Value)


// import React from "react";
// import { useState } from "react";

// function App(){
//   // camelCase - backgroundColor , borderRadius example

//   const [ count , setCount] = useState(5)

//   function Increase(){
    
//     setCount(count+1)

//     console.log(count)
//   }

//   return(
//     <div>

//         <h2>Cart/Like/Count :  {count}   </h2>
//          <button onClick={Increase}> Increase</button>

//     </div>
//   )

// }

// export default App


//Show/Hide password 
// import { useState } from "react";


// function App(){

//   const [show , setShow] = useState(false)

//   return(
//     <div>
//       <input type={show ? "text" : "password"}  placeholder="Enter your password"  />

//       <button onClick={ ()=>  setShow(!show)     } >Show/Hide</button>
//     </div>
//   )
// }

// export default App

import { useState } from "react";

function App(){

const [isfollow , setIsfollow] = useState(false)

  return(
    <div>
      <button  onClick={()=> setIsfollow(!isfollow) }  > {isfollow ? "Following" : "Follow" }  </button>
    </div>
  )
}
export default App

//Login - Logut Button