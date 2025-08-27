// import { createSlice } from '@reduxjs/toolkit'
// import toast from 'react-hot-toast';

// const initialState = {
//   pastes: localStorage.getItem("pastes")
//   ? JSON.parse(localStorage.getItem("pastes")) //parse data or retrieve data
//   :[]
// }

// export const pasteSlice = createSlice({
//   name: 'paste',
//   initialState,
//   reducers: {
//     //reducer functions
//     addToPastes: (state,action) => {
//       const paste=action.payload;

//       //add a check -> paste already exist
//       state.pastes.push(paste)
//       localStorage.setItem("pastes", JSON.stringify(state.pastes));
     
//       toast.success("Paste created successfully")
      
      
//     },
//     updateToPastes: (state,action) => {
//       const paste=action.payload
//       const index=state.pastes.findIndex((item)=>item._id=== paste._id)
//       if(index>=0) {
//         state.pastes[index]=paste

//         localStorage.setItem("pastes",JSON.stringify(state.pastes))
//         toast.success("Paste updated")
//       }
      
//     },
//     resetAllPastes: (state, action) => {
//       state.pastes=[]
//       localStorage.removeItem("pastes")

//     },
//     removeFromPastes:(state,action) =>{
//       const pasteId=action.payload
//       console.log(pasteId);

//       const index=state.pastes.findIndex((item)=>item._id===pasteId)

//       if(index>=0) {
//         state.pastes.splice(index,1)
//         localStorage.setItem("pastes",JSON.stringify(state.pastes))
//         toast.success("Paste deleted")
//       }
      

//     },
//   },
// })

// // Action creators are generated for each case reducer function
// export const { addToPastes,removeFromPastes,resetAllPastes,updateToPastes } = pasteSlice.actions

// export default pasteSlice.reducer


import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

let parsedPastes = [];
try {
  const stored = localStorage.getItem("pastes");
  parsedPastes = stored ? JSON.parse(stored) : [];
} catch (e) {
  console.error("Invalid JSON found in localStorage for 'pastes'. Clearing it.");
  localStorage.removeItem("pastes");
}

const initialState = {
  pastes: parsedPastes
};

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state,action) => {
      const paste=action.payload;
      state.pastes.push(paste)
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste created successfully")
    },
    updateToPastes: (state,action) => {
      const paste=action.payload
      const index=state.pastes.findIndex((item)=>item._id=== paste._id)
      if(index>=0) {
        state.pastes[index]=paste
        localStorage.setItem("pastes",JSON.stringify(state.pastes))
        toast.success("Paste updated")
      }
    },
    resetAllPastes: (state) => {
      state.pastes=[]
      localStorage.removeItem("pastes")
    },
    removeFromPastes:(state,action) =>{
      const pasteId=action.payload
      const index=state.pastes.findIndex((item)=>item._id===pasteId)
      if(index>=0) {
        state.pastes.splice(index,1)
        localStorage.setItem("pastes",JSON.stringify(state.pastes))
        toast.success("Paste deleted")
      }
    },
  },
})

export const { addToPastes,removeFromPastes,resetAllPastes,updateToPastes } = pasteSlice.actions
export default pasteSlice.reducer
