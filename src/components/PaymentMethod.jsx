import React from 'react'

import { TbTruckDelivery } from "react-icons/tb";
import { MdOutlinePayment } from "react-icons/md";
import { TbMessageQuestion } from "react-icons/tb";


const BelieveData = [
    {
        name: "Free Delivery (Above $25) ",
        description : "Delivery happens within one day",
        icon: (<TbTruckDelivery className='text-5xl'></TbTruckDelivery>),
        
    },
    {
        name: "Paymont Options ",
        description : "Online Payment",
        icon : (<MdOutlinePayment className='text-5xl'></MdOutlinePayment>),
        
    },
    {
        name: "Customer Support ",
        description : "ubaidurrehman78611@gmail.com",
        icon: (<TbMessageQuestion className='text-5xl'></TbMessageQuestion>),
        
    },
    {
      name: "Customer Support ",
      description : "ubaidurrehman78611@gmail.com",
      icon: (<TbMessageQuestion className='text-5xl'></TbMessageQuestion>),
      
  },
    
]

export const PaymentMethod = () => {
  return (
    <div className='py-14 sm:min-h-[300px] sm:grid sm:place-items-center'>
    <div className='container'>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4'>
        {
          BelieveData.map((data) => (
            <div key={data.name}
              className='card text-center group flex flex-col sm:flex-row items-start gap-4 p-4 rounded-lg bg-white shadow-md'>
  
              <div className='flex items-center justify-center w-16 h-16'>
                {data.icon}
              </div>
  
              <div className='text-left flex-1'>
                <h1 className='text-xl font-bold mb-2'>
                  {data.name}
                </h1>
                <p>
                  {data.description}
                </p>
              </div>
  
            </div>
          ))
        }
      </div>
    </div>
  </div>
  


  

  )
}

