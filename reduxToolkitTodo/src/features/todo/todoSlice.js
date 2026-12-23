// import { createSlice, nanoid } from "@reduxjs/toolkit";

// const initialState ={
//     todos: [{
//         id: 1,
//         text: "Hello"
//     }]
// }

// export const todoSlice = createSlice({
//     name: "name",
//     initialState,
//     reducers: {
//         addTodo: (state, action ) =>{
//             const typeTodo ={
//                 id: nanoid(),
//                 text: action.payload
//             }
//             state.todos.push(typeTodo)
//         },

//         deleteTodo: (state,action)=>{},
//         updateTodo: (state, action)=>{}
//     }
// })





import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState ={
    todos: [{
        id: 1,
        text: "hello"
    }]
}

export const todoSlice = createSlice({
    name: nametodo,
    initialState,
    reducers: {
        addTodo: (state,action)=>{
            const typeTodo = {
                id: nanoid(),
                text: action.payload
            }
            state.action.push(typeTodo)
        },
        deleteTodo: (state,action)=>{}
    }
})