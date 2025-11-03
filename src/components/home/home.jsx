import react from 'react'
import './home.css'
import cartoon from '..//../assets/images/image1.jpg'
import About from '../ABOUT/about'
import Work from '../Work/work'
import Service from '../Services/Services'
import Testinomial from '../Testinomial/Testinomial'
import Blog from '../Blog/blog'
import Contact from '../contact/contact'

const Home = () => {
    return (
       
        <>
 <div className='child1'>
     <span>....  </span>  
          <span >+92)0921323847589</span> 
          <span>SCROLL ROLL  ⟶</span>



       </div>
         <div className='parent'>
           <div className='parent2'>
         <div className='child2'>
           <h5>CURRENTLY AVAIABLE FOR FREELANCE <br />  WORLDWIDE ↗</h5>
           <hr />
     </div>
         <div className='child3'>
           <h1>CREATIVE VISUAL <br />DESIGNER</h1>
         </div>
         <div className='child4'>
           <span>⟶</span>
         <span className='ss1'>▶</span>
           <span>Work Process</span>
        </div>
         </div>
         <div>
          <img src={cartoon} className='img2'/>
         </div>
      </div>



      <About/>
      <Work/>
      <Service/>
      <Testinomial/>
      <Blog/>
      <Contact/>
     </>
    )
}
export default Home;