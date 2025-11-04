import React from 'react';
import {useSelector,useDispatch} from 'react-redux'
import CartItem from './CartItem';
import { toggleStatusTab } from '../store/Cart';



const CartTab = () => {

    const carts = useSelector(store=>store.cart.items)
    const statusTab = useSelector(store=>store.cart.statusTab)
    const dispatch = useDispatch()
    const handleToCloseCart = () =>{
        dispatch(toggleStatusTab())
    }

  return (
    <div>
  {/* Overlay */}
  {statusTab && (
    <div
      className="fixed inset-0 bg-black opacity-50 z-40"
      onClick={handleToCloseCart}
    ></div>
  )}

  {/* Cart Panel */}
  <div
    className={`fixed top-0 right-0 bg-gradient-to-br from-green-400 via-green-500 to-green-600 transform transition-transform duration-500 shadow-2xl w-96 h-full grid grid-rows-[60px_1fr_60px] z-50 ${
      statusTab === false ? "translate-x-full" : ""
    }`}
  >
    <h2 className="p-5 text-white font-bold text-2xl">Shopping Cart</h2>
    <div className="p-5 overflow-y-auto">
      {carts.map((item, key) => (
        <CartItem key={key} data={item} />
      ))}
    </div>
    <div className="grid grid-cols-2">
    <button 
  onClick={handleToCloseCart} 
  className="bg-black text-white border border-white rounded-md px-4 py-2"
>
  Close
</button>

<button className="bg-black text-white border border-white rounded-md px-4 py-2">
  Checkout
</button>
 </div>
  </div>
</div>

  
  );
};

export default CartTab;
