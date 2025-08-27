
import { useState } from 'react'
import './App.css'
import Card from './components/Card'

function App() {
  //create state
  //manage state
  //change state
  //sync state in all child
  const [name,setName]=useState('')

  return (
    
      <div>
       {/* <Card name="Prajwal Shet" /> */}
       <Card title="Card1" name1={name} setName1={setName}/>
       <Card title="Card2" name1={name} setName1={setName}/>
       <p>I am inside parent Component and value of name is {name}</p>
      </div>
    
  )
}

export default App
