import React from 'react';
import { Product } from './Product';
import ProductCart from '../components/ProductCart'


const Home = () => {
  return (
    <div>
      <h1 data-aos="fade-up" className="text-3xl my-5 font-bold text-b">
         Products
      </h1>

      <div className='grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-5'>

        {Product.map((product,key)=>
        <ProductCart key={key} data={product}/>
        )}

      </div>
    </div>
  );
};

export default Home;
