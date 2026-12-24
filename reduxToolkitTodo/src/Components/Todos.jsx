
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteTodo, updateTodo } from '../features/todo/todoSlice'

function Todos() {

    const toDos = useSelector(state => state.todos)

    const [editText, setEditText] = useState("")
    const [editId, setEditId] = useState(null)

    const dispatch = useDispatch()

    const updateTodoHandler = (id) => {
        dispatch(updateTodo({
            id: id,
            text: editText
        }))

        setEditId(null)
        setEditText("")
    }

    return (
        <>
            <div>Todo</div>

            <ul className="list-none">

                {toDos.map((e) => (

                    <li
                        className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
                        key={e.id}
                    >

                        <div className="text-white">

                            {editId === e.id ? (

                                <input
                                    value={editText}
                                    onChange={(event) =>
                                        setEditText(event.target.value)
                                    }
                                />

                            ) : (

                                <div>{e.text}</div>

                            )}

                        </div>

                        <div className="flex gap-2">

                            <button
                                onClick={() => dispatch(deleteTodo(e.id))}
                                className="text-white bg-red-500 px-4 py-1 rounded"
                            >
                                Delete
                            </button>

                            {editId === e.id ? (

                                <button
                                    onClick={() => updateTodoHandler(e.id)}
                                    className="text-white bg-green-500 px-4 py-1 rounded"
                                >
                                    Update
                                </button>

                            ) : (

                                <button
                                    onClick={() => {
                                        setEditId(e.id)
                                        setEditText(e.text)
                                    }}
                                    className="text-white bg-blue-500 px-4 py-1 rounded"
                                >
                                    Edit
                                </button>

                            )}

                        </div>

                    </li>

                ))}

            </ul>
        </>
    )
}

export default Todos
