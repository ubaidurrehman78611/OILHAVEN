

import { IoMdSearch } from "react-icons/io";

import Logo from "../assets/logo.png"
import { FaCaretDown } from "react-icons/fa";

const Menu = [
  
  {
    id:1,
    name:"Our Story",
    link:"/story",
  },
  {
    id:2,
    name:"Products",
    link:"/#",
  },
  {
    id:3,
    name:"Believe",
    link:"/#",
  },
  {
    id:4,
    name:"Reviews",
    link:"/#",
  },
]


const Navbar = () => {
 

  return (
    <div className='shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40'>
     <div className='bg-gradient-to-r from-green-400 to-green-600 py-2'>
     <div className='container flex justify-between items-center'>
  <div>
    <a href="" className='font-bold text-2xl text-white sm:text-3xl flex gap-2 pl-0'>
      <img src={Logo} alt="Logo" className='w-10'/>
      Anveshan
    </a>
  </div>

  <div className="flex justify-between items-center gap-4">
    <div className='relative group w-full max-w-xs pr-0'>
      <input
        type="text"
        placeholder='search'
        className='w-full sm:w-[200px] transition-all duration-300 rounded-full border border-gray-300 px-2 py-1 focus:outline-none focus:border-1 focus:border-green-900'
      />
      <IoMdSearch className='text-gray-500 group-hover:text-green-700 absolute top-1/2 -translate-y-1/2 right-3'/>
    </div>
  </div>
</div>

</div>


      <div className="flex justify-center">
        <ul className="sm:flex hidden items-center gap-4">
            {
                    Menu.map((data)=>(
                      <li key={data.id}>
                        <a href={data.link} className="inline-block w-full rounded-md p-2">{data.name}</a>
                      </li>
                    ))}
            
         
        </ul>
      </div>


    </div>

  );
};

export default Navbar;
