import React from 'react'
import download from '../assets/download.png'
import './UserCard.css'

const UserCard = (props) => {
  return (
    <div className='user-container' style={props.style}>
        <p id='user-name'>{props.name}</p>
        <img id='user-img' src={download} alt="prajwal" />
        <p id='user-desc'>{props.desc}</p>

    </div>
  )
}

export default UserCard