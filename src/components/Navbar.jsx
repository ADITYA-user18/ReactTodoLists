import React from 'react'

const Navbar = () => {
  return (
    <div>

        <nav className='flex justify-between bg-red-500 text-white h-12 items-center '>
            <div className="logo ml-6 font-bold">ITodo</div>

           
                <ul className='flex gap-4 mr-6 font-bold '>
                    <li className='hover:scale-105'>Home</li>
                    <li className='hover:scale-105'>ToDo Details</li>
                    
                </ul>
           


        </nav>
      
    </div>
  )
}

export default Navbar
