import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const TimerComponent = () => {
    const [seconds,setSeconds]=useState(0)

    useEffect(()=>{
        const intervalId=setInterval(()=>{
            console.log("setInterval executed");
            
            setSeconds(prevSeconds=>prevSeconds+1)
        },1000)

        return ()=>{
            console.log("time to stop");
            
            clearInterval(intervalId)
        }
    },[]) 
    //it will eun only on first render


  return (
    <div>
        <h1>Seconds:{seconds}</h1>
    </div>
  )
}

export default TimerComponent