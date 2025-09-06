import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
// import { ToastContainer, toast } from 'react-toastify';
import './form.scss';
import axios from 'axios';

const schema = yup.object().shape({
    task: yup.string().required('Введите имя!'), 
})

export default function Forms({getTodoLists, searchValue, setSearchValue}) {
    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: yupResolver(schema)
    });
    const submit = (e) => {
        console.log(e);
        axios.post('http://localhost:5000/todoList', {...e, status: false})
        .then(() => getTodoLists())
        .catch((e) => console.log(e))
    }
    
  return (
    <form className="form" onSubmit={handleSubmit(submit)}> 
        <h1>Add a new todo...</h1>
        <input {...register('task')} placeholder="Имя" />
        <input value={searchValue} onChange={(e) => setSearchValue(e.target.value)} placeholder="Поиск" />
        <p className='error'>{errors.task?.message}</p>
        <button type="submit">Submit</button>
        {/* <ToastContainer /> */}
    </form>
  )
}

