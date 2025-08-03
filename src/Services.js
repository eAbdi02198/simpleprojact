import React from 'react'
import './Services.css'
import { FaLaptopCode, FaMobileAlt, FaPaintBrush, FaServer, FaChartLine, FaCloud } from "react-icons/fa";
import './Services.css'
export default function Services() {
    let servicesinfos=[
        {id:1,name:"Web Development",matn:"We build modern and responsive websites",icon:<FaLaptopCode />},
        {id:2,name:"Mobile Apps",matn:"We create high performance mobile applications",icon:<FaMobileAlt />},
        {id:3,name:"UI/UX Design",matn:"We design beautiful and user-friendly interfaces",icon:<FaPaintBrush />},
        {id:4,name:"Server Management",matn:"We manage and maintain your servers",icon:<FaServer />},
        {id:5,name:"SEO & Marketing",matn:"We help your business grow online",icon:<FaChartLine />},
        {id:6,name:"Cloud Services",matn:"We provide secure and scalable cloud solutions",icon:<FaCloud />}
    ]
    
  return (
    <div className='service-page'>
      <h1 style={{fontSize:"50px",padding:"30px"}}>Our Services</h1>
      <div className='services-container'>
        {servicesinfos.map(service => (
          <div className="service-card" key={service.id}>
            <div className="icon" style={{fontSize:"40px",color:"#4CAF50"}}>{service.icon}</div>
            <h2>{service.name}</h2>
            <p>{service.matn}</p>
          </div>
        ))}
      </div>
    </div>
  )
}