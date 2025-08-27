import React from 'react'

const Card = (props) => {
  return (
    <div>
        {/* {props.name} */}
        <input type='text' onChange={(e)=>{props.setName1(e.target.value)}} />
        <p>Name variable value inside card : {props.title}:{props.name1}</p>
    </div>
  )
}

export default Card