
import './App.css'

function App() {
  
  function handleClick () {
    alert(`i am clicked`)

  }
  function handleMouseOver() {
    alert("para up mouse")
  }
  function handleInputChange(e) {
    // console.log("Input value changed");
    console.log("value till now",e.target.value);
    
    

  }

  function handleSubmit(e) {
    e.preventDefault()
    //i am writting my custom behavior down
    alert("form submit??")
  }

  return (
    <div>
      {/* <p onMouseOver={handleMouseOver} style={{border:"1px solid black"}}> i am a para</p>
      <button onClick={handleClick}>
        Click me
        </button> */}
        {/* <form onSubmit={handleSubmit}>
          <input type="text" onChange={handleInputChange} />
          <button type='submit'>Submit</button>
        </form> */}
        <button onClick={()=>alert("Button click ")}>
          click me
        </button>

    </div>
  )
}

export default App
