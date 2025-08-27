import './App.css'
import UserCard from './components/UserCard'


function App() {
 

  return (
    <div className='container'>
      <UserCard name="PN SH" desc="hello" style={{"border-radius":"10px"}}/>
      <UserCard name="PS SH" desc="hell"/>
      <UserCard name="PS SN" desc="hel"/>
    </div>
  )
}

export default App
