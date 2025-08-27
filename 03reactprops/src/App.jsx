import { useState } from 'react'

import './App.css'
import Card from './components/Card'
import Button from './components/Button'

function App() {
  const [count,setCount]=useState(0)

  function handleClick() {
    setCount(count+1)
  }
  

  return (
    <div>
      <Button incrementCount={handleClick} text="click meeee">
        <h1>{count}</h1>
        </Button>
      {/* <Card name="prajwal shet">
        <h1>Best web dev course</h1>
        <p>Trying to be consistent</p>
        <p>Completion soon</p>
        </Card>
        <Card children="i am children">
          Hello,how are you ?
        </Card> */}

    </div>
  )
}

export default App
