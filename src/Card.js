import { FaUser } from 'react-icons/fa'; // مثال آیکون آدمک
import './Card.css';

export default function Card({ name }) {
  return (
    <div className='card'>
      <FaUser className='icon' />
      <p>{name}</p>
    </div>
  )
}