
import { useState , useEffect} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { TodoProvider} from './contexts/TodoContext'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'

function App() {
  const [todos,setTodos] = useState([])
  // [] empty is liya rakha koi todo item ni ha jasa hi user items likha ga show hoga

  const addTodo= (todo) => {
    setTodos((previous) => [{id: Date.now(),...todo},...previous])
  }


  const updatedTodo=(id,todo) => {
    setTodos((previous)=>previous.map((previousTodo) =>(previousTodo.id===id ? todo:previousTodo)))  
  }

  const deleteTodo=(id) => {
    setTodos((previous) => previous.filter((todo) => todo.id !== id))
  }

   
  const toggleComplete=(id) =>{
    setTodos((previous) => previous.map((previousTodo) => previousTodo.id === id ? {...previousTodo, completed:!previousTodo.completed} : previousTodo) )
  }


  useEffect(()=>{
    const savedTodos=JSON.parse(localStorage.getItem("todos"))

    if (savedTodos && savedTodos.length>0) {
      setTodos(savedTodos)
    }
  },[])


  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos))
  },[todos])
  //basic functionality khtm ho gaya ha jis ma [addtodo,update,delete,togglecomplete] yaha basic khtm ab next local storage
  //agar hmm chaha previous todo delete na hoo to hmm callback use karta ha jasa uper howa ha
  //porana array sa new array bana do

  return (
    //Provider ka kaam data ko multiple components tak share karna hota hai,
    //  taake har component mein props baar baar pass na karne parein.
    <TodoProvider value={{todos,addTodo,updatedTodo,deleteTodo,toggleComplete}}>
  {/* functionality ma hmm [addtodo,updatetodo,delete,togglecomplete] ya sab kary ga  */}
      <div className="bg-gray-300 min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-black">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm />
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                        {todos.map((todo)=>(
                          <div key={todo.id}
                          className='w-full'
                          >  
                          <TodoItem todo={todo}/>

                          </div>
                        ))}
                        {/* index ko avoid karo div ma agar unique id ha to its a good practice for future */}
                        {/* {}iska matlab ha return karna value arrow ka bad,,,,()iska matlab ha automatic return karta ha */}
                    </div>
                </div>
            </div>
            </TodoProvider>
    
  )
}

export default App
// //• localStorage.setItem("key", "value")-       saves or updates an entry.
// • localStorage.getItem("key") —                 reads a stored value (or null if missing).
// • localStorage.removeItem("key") —              deletes one entry.
// • localStorage.clear() —                        ` -0I=|ZXCHGBNBVC M,ipes all entries for that origin

//useState(""): input ka text rakhta hai.
// useContext(TodoContext): context se addTodo leta hai.
// e.preventDefault(): page ko refresh hone se rokta hai.
// !text.trim(): khali ya sirf spaces wala todo add nahi hota.
// addTodo(text.trim()): naya todo add karta hai.
// setText(""): input khali karta hai.
// value={text}: input mein state ki value dikhata hai.
// onChange: har typing par state update karta hai.
