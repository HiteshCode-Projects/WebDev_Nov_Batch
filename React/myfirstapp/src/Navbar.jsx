import React from 'react'
import LoginBtn from './LoginBtn'

const Navbar = () => {
  return (
    <div>
      <nav>
        <h2>Brand Name</h2>
        <ul>
            <li>Home</li>
            <li>Contact</li>
            <li>Support</li>
        </ul>
       
      </nav>
       <LoginBtn />
    </div>
  )
}

export default Navbar
