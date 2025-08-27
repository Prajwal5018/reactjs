import React, { useContext } from 'react'
import { userContext } from '../App'
import { ThemeContext } from '../App'

const ChildC = () => {
    const user=useContext(userContext)
    const {theme,setTheme}=useContext(ThemeContext)
    function handleClick() {
        if(theme==='light')
            setTheme('dark')
        else
            setTheme('light')


    }

  return (
    <div>
       {/* data: {user.name} */}
       {/* {theme} */}
       <button onClick={handleClick}>
        Change Theme
       </button>
       data:{user.name}

    </div>
  )
}

export default ChildC