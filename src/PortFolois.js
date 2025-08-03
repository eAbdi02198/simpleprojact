import React, { useState } from 'react'
import './PortFolois.css'

import MyImage from './MyImage'
export default function PortFolois() {
    let [imginfos,setImginfos]=useState([
        {id:1,cover:"/images/رژ.jpg"},
        {id:2,cover:"/images/ساعت.webp"},
        {id:3,cover:"/images/عینک.webp"},
        {id:4,cover:"/images/گلدان.jpg"},
        {id:5,cover:"/images/گیلاس-خوری-2.jpg"},
        {id:6,cover:"/images/ادی.jpg"}
    ])
  return (
    <div className='portfoloist'>
        <h1>Portfoloist</h1>
        <div className="menu">
            <ul>
                <li><a href="">All</a></li>
                <li><a href="">Bissines</a></li>
                <li><a href="">SHop</a></li>
                <li><a href="">Game</a></li>
            </ul>
        </div>
        <div className="image-container">
            {imginfos.map(imginfo=>{
                return (<MyImage {...imginfo}></MyImage>)
            })}

        </div>
      
    </div>
  )
}
