

import './App.css'
import Navbar from './components/Navbar'
import HomePage from './components/HomePage'
import Testimonials from './components/Testimonials'
import Layout from './components/Layout'
import Home from './pages/Home'
import Detail from './pages/Detail'
import AOS from "aos";
import "aos/dist/aos.css";
import React from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Footer from './components/Footer'
import { OurStory } from './components/OurStory'
import { Believe } from './components/Believe'
import { Delivery } from './components/Delivery'
import { PaymentMethod } from './components/PaymentMethod'





function App() {
  React.useEffect(()=>{
    AOS.init({
      offset:100,
      duration:800,
      easing:"ease-in-sine",
      delay:100,
    });
    AOS.refresh();
  },[]);

  return (  
    <BrowserRouter>
    <Navbar />
    <HomePage/>
    <OurStory></OurStory>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home/>} />
        <Route path="/:slug" element={<Detail />} />
      </Route>
    </Routes>
    <Believe></Believe>
    <Delivery/>
    <PaymentMethod/>
    <Testimonials />
    
    <Footer/>
  </BrowserRouter>
    
  )
}

export default App
