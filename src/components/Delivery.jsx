import React from 'react'
import Image1 from "../assets/file.png"

import Image2 from "../assets/Motorbike-1-removebg-preview.png"
export const Delivery = () => {
  return (
    <div className="relative my-10 bg-slate-100 flex flex-col justify-start items-center">
  
    <div className="container pb-8 sm:pb-0 mt-10">
      
      <div className="flex flex-col sm:flex-row justify-between items-center gap-8">
        <div className="relative z-10 max-w-[310px]">
          <img src={Image1} alt="" className="w-full h-auto" />
        
        </div>
  
        <div className="relative z-10 max-w-[280px]">
          <img src={Image2} alt="" className="w-full h-auto" />
        </div>
      </div>
      
      
    </div>
  </div>
  

  
  
  )
}
