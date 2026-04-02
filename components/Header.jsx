
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div>
      <nav className='flex justify-end py-4 px-6 bg-amber-300  font-bild text-red-400'>
        <ul className='flex gap-3 '>
        <li><Link to={"/"}>Home</Link></li>
        <li><Link to={"/about"}>About</Link></li>
        <li><Link to={"/contact"}>Contact</Link></li>
        </ul>
        
      </nav>
    </div>
  )
}

export default Header
