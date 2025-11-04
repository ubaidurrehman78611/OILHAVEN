import React, { useEffect , useState } from 'react';
import { useParams } from 'react-router-dom';
import { Product } from './Product';
import {useDispatch} from 'react-redux'
import { addToCart } from '../store/Cart';



const Detail = () => {
    const {slug} = useParams()
    const [detail, setDetail] = useState([])
    const dispatch = useDispatch()
    const [quantity,setQuantity] = useState(1)
    useEffect(()=>{
        const findDetail = Product.filter(product => product.slug === slug)
        if(findDetail.length>0){
            setDetail(findDetail[0])
        }
        else{
            window.location.href = '/'
        }
    },[slug])
    const handleMinusQuantity  =()=>{
        setQuantity(quantity-1<1?1:quantity-1)
    }
    const handlePlusQuantity=()=>{
        setQuantity(quantity+1)
    }
    const handleAddToCart = ()=>{
        dispatch(addToCart({
            productId : detail.id,
            quantity:quantity
        }))

    }
  return (
    <div className="bg-gradient-to-r from-green-100 via-green-200 to-green-300 p-5 sm:p-10 rounded-xl">
    <h1 className="text-2xl sm:text-3xl text-center font-bold mb-6 sm:mb-10">
      Product Detail
    </h1>
  
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 mt-5 bg-white p-5 sm:p-8 rounded-xl shadow-lg">
      <div className="flex justify-center items-center">
        <img src={detail.image} alt={detail.name} className="w-full rounded-lg shadow-md" />
      </div>
      <div className="flex flex-col gap-4 sm:gap-5 justify-center">
        <h1 className="text-3xl sm:text-4xl uppercase font-bold text-gray-800 text-center sm:text-left">
          {detail.name}
        </h1>
        <p className="font-bold text-2xl sm:text-3xl text-gray-900 text-center sm:text-left">
          <span className="text-red-500">$</span>
          <span className="text-gray-900">{detail.price}</span>
        </p>
  
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-center">
          <div className="flex gap-2 justify-center items-center">
            <button
              className="bg-gray-100 h-full w-10 font-bold text-xl rounded-xl flex justify-center items-center hover:bg-gray-200 transition"
              onClick={handleMinusQuantity}
            >
              -
            </button>
            <span className="bg-gray-200 h-full w-10 font-bold text-xl rounded-xl flex justify-center items-center">
              {quantity}
            </span>
            <button
              className="bg-gray-100 h-full w-10 font-bold text-xl rounded-xl flex justify-center items-center hover:bg-gray-200 transition"
              onClick={handlePlusQuantity}
            >
              +
            </button>
          </div>
          <button
            className="bg-gradient-to-r from-green-400 to-green-600 hover:scale-105 duration-200 text-white py-2 px-4 rounded-full"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
        <p className="text-gray-700 leading-relaxed text-center sm:text-left">
          {detail.description}
        </p>
      </div>
    </div>
  </div>
  
  

  );
};

export default Detail;
