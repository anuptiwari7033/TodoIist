import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
     <div className='container mx-5 my-5 bg-teal-100 p-5 rounded-xl'>
      <div>
        <h1 className='adodo text-lg font-bold'>herre add your odo</h1>
        <input className='bg-amber-100 w-1/2' type='text'/>
        <button className='bg-blue-900 text-white px-2 mx-5 rounded-md hover:bg-violet-20'>add</button>
      </div>
      <h1 className='text-1xl font-bold'>your tosod</h1>
      <div className='todos'>
        <div className='todo flex justify-between'>
          <div className='bg-slate-50'py-9>thise is first task completed</div>
         <div className='flex gap-3 mx-40'>
          <button className='bg-blue-900 text-white px-2 mx-5 rounded-md hover:bg-violet-20'>EDIT</button>
           <button className='bg-blue-900 text-white px-2 mx-5 rounded-md hover:bg-violet-20'>DELETE</button>
         </div>
        </div>
      </div>
     </div>

    </>
  )
}

export default App
