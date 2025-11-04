import React, { useEffect, useState } from 'react';
import { Product } from '../pages/Product';
import {useDispatch} from 'react-redux'
import { changeQuantity } from '../store/Cart';

const CartItem = (props) => {
    const  {productId, quantity}  = props.data
    const [detail, setDetail ] = useState([])
    const dispatch  = useDispatch()

    useEffect(()=>{
        const findDetail  = Product.filter(product => product.id === productId)[0]
        setDetail(findDetail)
    },[productId])

    const handleMinusQuantity =()=>{
        dispatch(changeQuantity({
            productId:productId,
            quantity:quantity-1
        }))
    }
    const handlePlusQuantity =()=>{
        dispatch(changeQuantity({
            productId:productId,
            quantity:quantity+1
        }))
    }

  return (
    <div className="flex justify-between items-center bg-gradient-to-r from-green-500 to-green-700 text-white p-3 border-b-2 border-green-800">
  <img src={detail.image} alt="" className="w-12 rounded-full border-2 border-white" />
  <h3 className="font-semibold text-lg">{detail.name}</h3>
  <p className="font-semibold">${detail.price * quantity}</p>
  <div className="w-24 flex justify-between gap-2">
    <button className="bg-green-200 rounded-full w-7 h-7  text-green-800 hover:bg-green-300 transition" onClick={handleMinusQuantity}>-</button>
    <span className="font-semibold">{quantity}</span>
    <button className="bg-green-200 rounded-full w-7 h-7 text-green-800 hover:bg-green-300 transition" onClick={handlePlusQuantity}>+</button>
  </div>
</div>

  );
};

export default CartItem;
