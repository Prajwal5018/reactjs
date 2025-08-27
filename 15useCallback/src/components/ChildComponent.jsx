import React from 'react'

const ChildComponent = React.memo((props) => {
    console.log("Child component go re-rendered again");
    
  return (
    <div> 
        <button onClick={props.handleClick}>{props.buttonName}</button>
    </div>
  )
})

export default ChildComponent
//React.memo -> wrap->Component ->Component re-render tabhi hoga jab props chnage honge nahi toh re-rendder nhi hoga
//if u r sending a function,then react.memo wont be able to save you from re-rendering