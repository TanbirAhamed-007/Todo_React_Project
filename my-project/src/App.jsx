import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoLists from './components/TodoLists';
import DeleteModal from './components/DeleteModal';
import EditModal from './components/EditModal';

const App = () => {
    const [delmodal, setdModal] = useState(false)
    const [todoId, settodoId] = useState(null)

    const [editmodal, seteModal] = useState(false)
    const [editid, seteditId] = useState(null)

    const [todo, setTodo] = useState(() => {
        const savedTodo = localStorage.getItem("todos");
        return savedTodo ? JSON.parse(savedTodo) : [];
    });

    function handleAdd(val) {
        setTodo([...todo, { title: val, id: Date.now() }]);
    }



    function handeldelete(id) {
        setdModal(true)
        settodoId(id)
    }
    const canceldelmodal = () => {
        setdModal(false)
        settodoId(null)
    }
    const delTodoModal = () => {
        setTodo(todo.filter((item) => item.id !== todoId));
        setdModal(false)
        settodoId(null)
    }

    const handeledit = (id) => {
        seteModal(true)
        seteditId(id)
    }
    const canceledit = () => {
        seteModal(false)
        seteditId(null)
    }

    const confromedit = (newtext) => {
        setTodo(todo.map((item) => item.id === editid.id ? { ...item, title: newtext } : item))
        seteModal(false)
        seteditId(null)
    }

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todo));
    }, [todo]);

    return (
        <div>
            <TodoForm handleAdd={handleAdd} />
            <TodoLists todo={todo} handeldelete={handeldelete} handeledit={handeledit} />
            {
                delmodal && <DeleteModal canceldelmodal={canceldelmodal} delTodoModal={delTodoModal} />
            }
            {
                editmodal && <EditModal canceledit={canceledit} confromedit={confromedit} currenttext ={editid.title} />
            }
        </div>
    );
};

export default App;
