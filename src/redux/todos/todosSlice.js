import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    items: [], // [{ id, text, completed }]
};

const todosSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: {
            reducer: (state, action) => {
                state.items.unshift(action.payload); // immer lets us "mutate"
            },
            prepare: (text) => ({
                payload: { id: nanoid(), text: text.trim(), completed: false },
            }),
        },
        toggleTodo: (state, action) => {
            const t = state.items.find(x => x.id === action.payload);
            if (t) t.completed = !t.completed;
        },
        removeTodo: (state, action) => {
            state.items = state.items.filter(t => t.id !== action.payload);
        },
    },
});

export const { addTodo, toggleTodo, removeTodo } = todosSlice.actions;
export default todosSlice.reducer;

// simple selectors
export const selectTodos = (state) => state.todos;
