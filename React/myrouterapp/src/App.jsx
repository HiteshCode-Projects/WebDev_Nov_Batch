import React from "react";
import {BrowserRouter , Routes , Route, Link} from "react-router-dom";

function Home(){
return <h2>This is HOme Page</h2>
}

function About(){
return <h2>This is ABout Page</h2>
}

function Support(){
return <h2>This is Support Page</h2>
}

function PageNotFoun(){
  return <h2>404 Page Not Found</h2>
}


function App(){
  return(
    <BrowserRouter>


   <nav>
    <Link to="/" >Home</Link>  ||
    <Link to="/about" > About</Link>  || 
    <Link to="/support">Support</Link>
   </nav>

    
    <Routes>

    <Route  path="/"  element={ <Home />  }        />

    <Route  path="/about"  element={ <About />  }    />

    <Route  path="/support"  element={ <Support />  }    />

     <Route  path="*"  element={ <PageNotFoun   />} />

    </Routes>


    </BrowserRouter>
  )
}

export default App