
import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'
import { useRef } from 'react';

function App() {
//   const [count, setCount] = useState(0)
//   let val=useRef(0); //0 value is in current field of useRef hook 
//   // //normal variable on re-render reinitializes its value,useref through created variable persists its value across rerenders
//   function handleIncrement() {
//     val.current=val.current+1
//     console.log("value of val",val.current);
    
//     setCount(count+1)
//   }
//   useEffect(()=>{
//     console.log("ran on every render");
    

//   }) //runs on every render
// let btnRef=useRef()
//   function changeColor() {
//     btnRef.current.style.backgroundColor="red"
//ends here part1

const [time,setTime]=useState(0)
let timerRef=useRef(null)
function startTimer () { //for every setTime value re-renders
 timerRef.current=  setInterval(()=>{ //across re-render value persists in timeRef.current
    setTime(time=>time+1)
  },1000)

}
function stopTimer() {
  clearInterval(timerRef.current)
  timerRef.current=null

}
function resetTimer() {
  stopTimer()
  setTime(0)

}

  

  return (
   
      // <div>
      //  <button ref={btnRef} onClick={handleIncrement}>
      //   Increment
      //  </button>
      //  <br />
      //  <button onClick={changeColor}>
      //   Change colour of 1st button
      //  </button>
      //  <br />
      //  <div>
      //   Count:{count}
      //  </div>
      // </div>
     //part1 end

     <div>
      <h1>Stopwatch: {time} seconds</h1>
      <button onClick={startTimer}>Start</button>
      <br />
      <br />
      <button onClick={stopTimer}>Stop</button>
      <br />
      <br />
      <button onClick={resetTimer}>Reset</button>
     

     </div>
  )
}


export default App
