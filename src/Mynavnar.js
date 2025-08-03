import React from 'react'
import './Mynavbar.css'
export default function Mynavnar() {
  return (
    <div className='navbar'>

        <div className="logo"><img src="./images/saffron-brand-logo.png" alt="" /></div>
        <nav>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Services</a></li>
                <li><a href="#">Prouducts</a></li>
            </ul>
        </nav>
      <div className="link">
        <a href="">start</a>
      </div>
    </div>
  )
}
