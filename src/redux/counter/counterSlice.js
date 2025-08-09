import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: { value: 0 },
    reducers:
        {   
        incremnet: (state) => { state.value += 1 },
        decrement: (state) => { state.value -= 1 },
        incrementByAmmount: (state, action) => { state.value += action.payload },
        decrementByAmmount: (state, action) => { state.value -= action.payload },
        reset:(state)=>{state.value=0}
}
})

export const { incremnet, decrement, incrementByAmmount,decrementByAmmount,reset } = counterSlice.actions
export default counterSlice.reducer