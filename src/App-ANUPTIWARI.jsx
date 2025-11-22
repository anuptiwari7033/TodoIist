import { useState ,useEffect} from 'react'
import { v4 as uuidv4 } from 'uuid';
import Navbar from './components/Navbar'
function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const handlechange=(e)=>{
    setTodo(e.target.value)
  }
  const addtodo=()=>{
    setTodos([...todos,{ id:uuidv4(),todo,iscomplited:false}])
    setTodo("")
  }
  
  const handleCheckbox = (e) => { 
    let id = e.target.name;  
    let index = todos.findIndex(item=>{
      return item.id === id;
    }) 
    console.log(e.id)
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }
  return (
    <>
    <Navbar/>
     <div className='container mx-5 my-5 bg-teal-100 p-5 rounded-xl h-100'>
      <div>
        <h1 className='adodo text-lg font-bold'>herre add your odo</h1>
        <input onChange={handlechange} value={todo} type='text'className='bg-amber-100 w-1/2'/>
        <button onClick={addtodo} className='bg-blue-900 text-white px-2 mx-5 rounded-md hover:bg-violet-20'>add</button>
      </div>
      <h1 className='text-1xl font-bold'>your given_todo</h1>
      <div className='todos'>
       { todos.map(item=>{  
        return (
        <div key={item.id} className='todo flex justify-between my-5'>
          
          <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.iscompleted} id="" />
          <div className='bg-slate-50 w-1/2 rounded-lg p-3'>{item.todo}</div>
         <div className='flex gap-3 mx-40'>
          <button className='bg-blue-900 text-white px-2 mx-5 rounded-md hover:bg-violet-20'>EDIT</button>
           <button  className='bg-blue-900 text-white px-2 mx-5 rounded-md hover:bg-violet-20'>DELETE</button>
         </div>
        </div>
        )
          })}
      </div>
     </div>

    </>
  )
}

export default App
