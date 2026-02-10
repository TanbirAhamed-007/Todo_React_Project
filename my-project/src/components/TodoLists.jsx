import React from 'react'

const TodoLists = ({ todo, handeldelete, handeledit }) => {
    function delTodo(id) {
        handeldelete(id)
    }
    return (
        <div className='items-center min-w-[500px] max-w-[500px] rounded-lg min-h-[200px] max-h-[200px] overflow-y-auto bg-[#E491C9] text-center py-[10px] absolute top-[40%] justify-self-center px-[10px]'>
            {
                todo.map((item) => <p className=' mt-[8px] flex justify-between overflow-x-auto whitespace-nowrap max-w-[346px] h-[30px] rounded-lg bg-[#F1E9E9] pl-[4px] pr-[5%] items-center' key={item.id}>{item.title}
                    <span className='absolute  text-white self-center mx-[70%]'>
                        <button className=' w-[60px] h-[30px] rounded-lg border-solid border-2 border-white bg-[#F1E9E9] text-black mr-[5px]' onClick={() => delTodo(item.id)}>Delete</button>
                        <button onClick={() => handeledit(item)} className='w-[60px] h-[30px] rounded-lg border-solid border-2 border-white bg-[#F1E9E9] text-black'>Edit</button>
                    </span>
                </p>)
            }
        </div>
    )
}

export default TodoLists
