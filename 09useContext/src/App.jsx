
import { createContext, useState } from 'react'
import './App.css'
import ChildA from './components/ChildA'
//step1:create context
const userContext= createContext()

//step2:wrap all the child inside a provider
//step3:pass value
//step4:consumer k andar jaake consume karlo


const ThemeContext=createContext()
function App() {
  const [user,setUser]=useState({name:"prajwal"})
  

  const [theme,setTheme]=useState('light')
  return (
    <userContext.Provider value={user}>
       <ThemeContext.Provider value={{theme,setTheme}}>
      <div id='container' style={{backgroundColor:theme==='light'?"beige":"black"}}>
        <ChildA/>

      </div>
      
    </ThemeContext.Provider>

    </userContext.Provider>
   
   
      // <>
      // <userContext.Provider value={user}>
      //   <ChildA/>

      // </userContext.Provider>
        
      // </>
     
  )
}

export default App
export {userContext}
export {ThemeContext}
