
import { useState } from 'react'
import './App.css'
import Logout from './components/Logout'
import LoginBtn from './components/LoginBtn'

function App() {
  const [isLoggedIn,setLoggedIn]=useState(true)

  //if-else
  // if(isLoggedIn) {
  //   return (
  //     <Logout/>
  //   )
  // }
  // else {
  //   return (
  //     <LoginBtn/>
  //   )
  // }
//ternary
  // return (
  //   <div>
  //     {isLoggedIn?<Logout/>:<LoginBtn/>}
  //   </div>
  // )
//Logical
// return (
//     <div>
//       <h1>Welcome evryone</h1>
//       <div>
//         {isLoggedIn&&<Logout/>}
//       </div>
//     </div>
//   )

//early run
if(!isLoggedIn) {
    return (
      <LoginBtn/>
    )
  }
  return (
    <div>
      <h1>Welcome evryone</h1>
      <div>
        {isLoggedIn&&<Logout/>}
      </div>
    </div>
  )

  //early
  



 
}

export default App
