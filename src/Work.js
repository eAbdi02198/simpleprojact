import { FaLaptopCode, FaMobileAlt, FaPaintBrush, FaDatabase } from "react-icons/fa";
import React, { useState } from 'react'
import './Work.css'
import Workcard from './Workcard'

export default function Work() {
  let [workinfos,setWorkinfos] = useState([
    {id:1, name:"lorem-ipsom-1", matn:"we are very very cool!", icon:<FaLaptopCode />},
    {id:2, name:"lorem-ipsom-2", matn:"we are very very cool!", icon:<FaMobileAlt />},
    {id:3, name:"lorem-ipsom-3", matn:"we are very very cool!", icon:<FaPaintBrush />},
    {id:4, name:"lorem-ipsom-4", matn:"we are very very cool!", icon:<FaDatabase />}
  ])

  return (
    <div className='container'>
      <div className="row">
        <div className="col">
          <img src="/images/1-10.jpg" alt="" />
        </div>
        <div className="col">
          {workinfos.map(workinfo => (
            <Workcard {...workinfo} key={workinfo.id} />
          ))}
        </div>
      </div>
    </div>
  )
}