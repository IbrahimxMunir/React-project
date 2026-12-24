
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [
        {
            id: 1,
            text: "hello"
        }
    ]
};

export const todoSlice = createSlice({
    name: "nametodo",
    initialState,

    reducers: {
        addTodo: (state, action) => {
            const typeTodo = {
                id: nanoid(),
                text: action.payload
            };

            state.todos.push(typeTodo);
        },

        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(
                (e) => e.id !== action.payload
            );
        },

        updateTodo: (state, action) => {
            const todo = state.todos.find(
                (e) => e.id === action.payload.id
            );

            if (todo) {
                todo.text = action.payload.text;
            }
        }
    }
});

export const { addTodo, deleteTodo, updateTodo } = todoSlice.actions;

export default todoSlice.reducer;
