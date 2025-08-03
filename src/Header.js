import React from 'react'
import './Header.css'
import Mynavnar from './Mynavnar'
import Intro from './Intro'
export default function Header() {
  return (
    <div className='header'>
        <Mynavnar></Mynavnar>
        <Intro></Intro>
      
    </div>
  )
}
