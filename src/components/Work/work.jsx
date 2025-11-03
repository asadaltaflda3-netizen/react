import react from 'react'
import './work.css'
import pro1 from'..//..//assets/images/pro1.webp'
import pro2 from'..//..//assets/images/pro2.webp'
import pro3 from'..//..//assets/images/pro5.webp'
import pro4 from'..//..//assets/images/pro6.webp'


const Work = () => {
    return (
        <>
        <div className='div'>
        <div className='line'></div>
        <h4 className='h4'><i>Complete Project</i></h4>
        <div className='line'></div>
        </div>
        <h1 className='h1'>Look At My Portfolio And Give Me <br /> Your Feedback</h1>
        <div className='images'>
            <div className='pro1'>
            <img src={pro1} />
            <span className='s1'>PRODUCT DESIGN</span> <br />
            <span className='s2'>Brand Identity&Motion Design</span>
            </div>
            <div className='pro2'>
            <img src={pro2} className='img2' />
            <span className='s01'>CREATIVE</span>
            <span className='s02'>Paper And Book Design</span>
            </div>

        </div>
        <div className='images1'>
            <div className='pro3'>
                <img src={pro3} className='imgpro4' />
                <div className='newdiv'>
            <span className='UI'>UI/UX DESIGNER</span> <br />
            <span className='mobile'>MOBILE APPLICATION DEVELOPMENT</span>
            </div>

            </div>
            <div>
                <img src={pro4} />
                <div className='new'>
            <span className='mockup'>MOCKUP DESIGN</span> <br />
            <span className='brand'>BRAND IDENTITY&MOTION DESIGN</span>
            </div>


            </div>
        </div>
        </>
    )
}
export default Work;