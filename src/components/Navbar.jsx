import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between text-white bg-slate-700 p-3'>
        <span>ToDo</span>
        <ul className='flex gap-2 mx-10'>
            <li className='cursor-pointer hover:font-bold'>home</li>
            <li  className='cursor-pointer hover:font-bold'>todo list</li>
        </ul>
    </nav>
  )
}

export default Navbar
