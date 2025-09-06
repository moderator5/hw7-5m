import Forms from "./components/Forms";
import { useEffect, useState } from "react";
import axios from 'axios';
import './app.scss';

export default function App() {
    const [todo, setTodo] = useState([]); 
    const [searchValue, setSearchValue] = useState('');
  
    const getTodoLists = () => {
        axios.get('http://localhost:5000/todoList')
        .then(({data}) => setTodo(data))
        .catch((e) => {console.log(e)})
    }

    const deleteTask = (id) => {
        axios.delete(`http://localhost:5000/todoList/${id}/`)
        .then(() => getTodoLists())
        .catch((e) => console.log(e))
    }

    const patchTask = (id, newTask) => {
        axios.patch(`http://localhost:5000/todoList/${id}/`, newTask)
        .then(() => getTodoLists())
        .catch((e) => console.log(e))
    } 

    useEffect(() => {
        getTodoLists();
    }, []);


  return (
    <div className="container">
        <Forms getTodoLists={getTodoLists} searchValue={searchValue} setSearchValue={setSearchValue} />

        <div className="tasks">
            {
                todo &&
                todo.filter(item => item.task.includes(searchValue.toLowerCase())).map((item) => (
                    <div className="task" key={item.id}>
                        <p 
                            onClick={() => patchTask(item.id, {status: !item.status})} 
                            className={item.status ? `done` : ''}
                        >{item.task}</p>
                        <button onClick={() => {deleteTask(item.id)}}>Delete</button>
                    </div>
                ))
            }
        </div>
    </div>
  )
}