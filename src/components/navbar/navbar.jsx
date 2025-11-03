import react from 'react'
import './navbar.css'
import { Link } from 'react-router-dom'


const Navbar = () => {
    return (
        <>
            <div className='container1'>
                <div className='con2'>
                    <div className='m'>M</div>
                    <div className='matias'>MATIAS</div>
                </div>
                <ul className='ul'>
                    <li className='li'><Link to='/'>HOME</Link></li>
                    <li><Link to='/about'>ABOUT</Link></li>
                    <li><Link to='work'>WORK</Link></li>
                    <li><Link to='services'>SERVICES</Link></li>
                    <li><Link to='testinomial'>TESTINOMIAL</Link></li>
                    <li><Link to='blog'>BLOG</Link></li>
                    <li><Link to='contact'>CONTACT</Link></li>
                </ul>
                <button className='button'>LETS TALK ⟶</button>
            </div>
        </>
    )
}
export default Navbar;