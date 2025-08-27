import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 0,
}

export const counterSlice = createSlice({
  name: 'counter', //slice name
  initialState: {
    value:0
  },
  //reducer functions
  reducers: {
    //increment,decrement , incrementByAmount are actions
    increment: (state) => {
      
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    },
    reset: (state) => {
      state.value = 0
    },
    //reducer function takes old state and action and gives a new state
    incrementByAmount: (state, action) => {
      state.value +=Number(action.payload) 
    },
  },
})


export const { increment, decrement, incrementByAmount,reset } = counterSlice.actions

export default counterSlice.reducer //export as a reducer so that you can export it
//we have to register in store