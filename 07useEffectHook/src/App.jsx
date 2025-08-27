
import { useEffect } from 'react'
import './App.css'
import { useState } from 'react'

function App() {
  


  //first->sideefeect function/logic
  //second->cleanup function in case if any button eventlistener is /button is unmounted
  //third->comma seperated dependency list

  // useEffect(() => {
  //   first
  
  //   return () => {
  //     second
  //   }
  // }, [third])

  //variation:1 
  //runs on every render
const [count,setCount]=useState(0)

  // function handleClick() {
  //   setCount(count+1)
  // }
  // useEffect(() => {
  //   alert("I will run on every render")
  
   
  // })

  //variation:2
  //that runs on first render
  // useEffect(()=>{
  //   alert("I will run on only first render")

  // },[])

  // function handleClick() {
  //   setCount(count+1)
  // }

  //variation:3
  //
  // useEffect(() => {
  //   alert("i will run every time when count is updated")
  // }, [count])
  
  //  function handleClick() {
  //   setCount(count+1)
  // }

  //variation:4
  //multiple dependencies
  const [total,setTotal]=useState(1)
  // useEffect(()=>{
  //   alert("i will run every time when count or total is updated")

  // },[count,total])

  function handleClick() {
    setCount(count+1)
    
  }
  function handleClickTotal() {
    setTotal(total+1)
  }
  //variation 5:
  //lets add cleanup function
  useEffect(() => {
    alert("count is updated")
  
    return () => {
      alert("Count is unmounted from ui")
    }
  }, [count])
  


  return (
    // <div>
    //   <button onClick={handleClick}>Click me</button>
    //   <br/>
    //   Count is{count}
    // </div>
    //for variation 4
    <div>
      <button onClick={handleClick}>Update Count</button>
      <br />
      Count is {count}

      <br/>
      <button onClick={handleClickTotal}>Update Total</button>
      <br />
      Total is {total}

    </div>
  )
}

export default App
