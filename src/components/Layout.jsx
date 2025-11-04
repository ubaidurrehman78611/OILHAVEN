import React from 'react';
import Header from './Header'
import CartTab from './CartTab'
import { Outlet } from 'react-router-dom';
import {useSelector} from 'react-redux'


const Layout = () => {
    const statusTabCart = useSelector(store=>store.cart.statusTab)
  return (
    <div className="bg-gray-100 my-6">
    <main className="w-full max-w-full m-auto p-5">
      <Header />
      <Outlet />
    </main>
  
    <div
      className={`fixed  top-0 right-0 h-full bg-white shadow-lg transform transition-transform duration-500 ${statusTabCart === false ? 'translate-x-full' : 'translate-x-0'}`}
    >
      <CartTab />
    </div>
  </div>
  
  );
};

export default Layout;
