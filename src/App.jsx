import React, { useEffect } from 'react'
import './index.css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Category from './components/Category'
import About from './components/About'
import Service from './components/Service'
import  Contact  from './components/Contact'
import Footer from './components/Footer'

function App() {

    useEffect(() => {
      AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        offset:100
      },[])
    })

  return (
    <div className="App">
    <Navbar />
    <Hero />
    <Products />
    <Category />
    <About />
    <Service />
    <Contact />
    <Footer />
    </div>
  )
}

export default App
