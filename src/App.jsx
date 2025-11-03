
import { Route, Routes } from 'react-router-dom'
import './App.css'
import About from './components/ABOUT/about'
import Blog from './components/Blog/blog'
import Contact from './components/contact/contact'
import Home from './components/home/home'
import Navbar from './components/navbar/navbar'
import Service from './components/Services/Services'
import Testinomial from './components/Testinomial/Testinomial'
import Work from './components/Work/work'

// import cartoon from './assets/images/person1.jpeg'
function App() {

  return (

    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/work' element={<Work/>}/>
      <Route path='/services' element={<Service/>}/>
      <Route path='/testinomial' element={<Testinomial/>}/>
      <Route path='/blog' element={<Blog/>}/>
      <Route path='/contact' element={<Contact/>}/>


    </Routes>


    </>
  )
}

export default App
