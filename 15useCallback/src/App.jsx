
import { useCallback, useState } from 'react'
import './App.css'
import ChildComponent from './components/ChildComponent'
import ExpensiveComponent from './components/ExpensiveComponent'

function App() { //jab bhi ek component re-render hota hai,uske saare ke saare function by default re-create hota hai,function re create hone se function ka reference badalta hai
//   const [count, setCount] = useState(0)
//   // function handleClick() {
//   //   setCount(count+1)
//   // }
//   const  handleClick= useCallback(()=> { //this function(handleClick) is freezed its reference wont be changed,child compo gets saved from unnecessary re-render
//     setCount(count+1)
//   },[]) //function is freezed

  return (
    // <div>
    //   <div>
    //     Count:{count}
    //   </div>
    //   <div>
    //     <button onClick={handleClick}>Increment</button>
    //   </div>
    //   <br /><br />
    //   <div>
    //     <ChildComponent buttonName="click me2" handleClick={handleClick} />
    //   </div>
      
    // </div>
    <div>
      <ExpensiveComponent/>
    </div>

  )
}

export default App
