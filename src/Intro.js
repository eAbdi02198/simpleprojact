import React, { useState } from 'react'
import './Intro.css'
import Card from './Card'

export default function Intro() {
  let [infos, setInfos] = useState([
    { id: 1, name: "eli" },
    { id: 2, name: "ali" },
    { id: 3, name: "emir" },
    { id: 4, name: "sali" }
  ])

  return (
    <div className='intro'>
      <h1>Storonh Digital Solution</h1>
      <h1>with CASOUKA</h1>
      <p>We are team of digital marketing</p>
      <div className="cardinfo-container">
        {infos.map(info => (
          <div className='col' key={info.id}>
            <Card {...info} />
          </div>
        ))}
      </div>
    </div>
  )
}