import React from 'react'

export default function Workcard({name,matn,icon}) {
  return (
    <div className='work-card'>
      <div className="icon" style={{fontSize:"30px", color:"#4CAF50", marginBottom:"10px"}}>
        {icon}
      </div>
      <h2>{name}</h2>
      <p>{matn}</p>
    </div>
  )
}