import React, { useState } from 'react'

const TodoForm = ({ handleAdd }) => {
    const [val, setVal] = useState("")
    function addTodo() {
        if (val.trim() === "") {
            alert("First Write a Task")
            setVal('')
        } else {
            handleAdd(val)
            setVal('')

        }

    }
 
    return (
        <div className='w-full h-[100vh] content-center bg-[#15173D] text-center  '>
            <h1 className='text-5xl text-white mb-[30px]'>TODO APP</h1>
            <div className='w-[50%] h-[400px] bg-[#982598] text-center py-[10px] rounded-[15px] justify-self-center relative overflow-y-hidden'>
                <input className='w-[56%] h-[30px] bg-[#F1E9E9] rounded-lg mr-[10px] mt-[20px] outline-none' type="text" placeholder='Enter your task' value={val} onChange={(e) => setVal(e.target.value)} />
                <button className='w-[60px] h-[30px] rounded-lg border-solid border-2 border-white bg-white text-black' onClick={addTodo}>Add</button>
            </div>
        </div>
    )
}

export default TodoForm
