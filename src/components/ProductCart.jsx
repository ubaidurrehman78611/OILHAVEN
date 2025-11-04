import React from 'react';
import { Link } from 'react-router-dom';
import {useSelector ,useDispatch} from 'react-redux'
import { addToCart } from '../store/Cart';



const ProductCart = (props) => {
    const carts = useSelector(store=>store.cart.items)
    console.log(carts)
    const {id,name,image,price,slug} = props.data
    const dispatch = useDispatch()
    const handleAddToCart = () =>{
        dispatch(addToCart({
            productId: id,
            quantity:1
        }))
    }
  return (
    <div
  data-aos="zoom-in"
  className="bg-gradient-to-r from-white to-gray-50 p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-gray-300"
  style={{ boxShadow: '0 10px 25px -5px rgba(34, 197, 94, 0.5), 0 5px 10px -5px rgba(34, 197, 94, 0.2)' }}
>
  <Link to={slug}>
    <img
      src={image}
      alt={name}
      className="w-full h-64 object-cover rounded-t-2xl drop-shadow-xl transition-transform duration-300 hover:scale-105"
    />
  </Link>
  <h3 className="text-3xl py-4 text-center font-bold text-gray-800 transition-colors duration-300 hover:text-gray-900">
    {name}
  </h3>
  <div className="flex justify-between items-center mt-4">
    <p className="text-lg">
      <span className="text-red-500">$</span>
      <span className="text-2xl font-bold text-gray-700">{price}</span>
    </p>
    <button
      onClick={handleAddToCart}
      className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 transform hover:scale-105 text-white py-2 px-5 rounded-full font-semibold transition-all duration-300"
    >
      Add to Cart
    </button>
  </div>
</div>

  



  );
};

export default ProductCart;
