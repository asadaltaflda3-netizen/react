import react from 'react'
import './testinomial.css'
import man from'..//../assets/images/man1.webp'
import man1 from'..//../assets/images/man2.webp'





const Testinomial = () => {
    return (
        <>
            <div className='div0'>
                <div className='line01'></div>
                <span className='testinomial'>Testinomial</span>
                <div className='line01'></div>
            </div>
            <h1 className='happy'>
                Happy Words From Happy <br />
                Customer

            </h1>
            <div className='container1'>
                <img src={man} className='man1'/>
                <p className='p1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima vel vero itaque. Laboriosam magni vero deleniti quasi nihil dolores libero at nulla   <br /> voluptas suscipit. Ut asperiores ad quibusdam cumque provident!Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima vel vero itaque. Laboriosam magni vero deleniti quasi nihil dolores libero   <br />  at nulla voluptas suscipit. Ut asperiores ad quibusdam cumque provident!
                </p>
                <h1 className='john'>JOHN MITCHLE </h1>
                <h1 className='owner'>BUSINESS OWNER</h1>
                <img src={man1} className='man2'/>
              
            </div>
            <h3>More than 100+ companies trusted us worldwide</h3>
        </>
    )
}
export default Testinomial;