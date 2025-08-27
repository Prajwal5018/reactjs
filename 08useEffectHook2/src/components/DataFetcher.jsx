import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const DataFetcher = () => {
    const [data,setData]=useState([])
    const [loading,setLoading]=useState(false)

    useEffect(() => {
      fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data=>{
        setData(data)
        setLoading(false)
        

      })

    
      
    }, [])
          //it will run only on first render
    



  return (
    <div>
        {loading? (
            <h1>loading...</h1>
        ):(
            <ul> {data.map(post=>{
            <li key={post.id}>{post.title}</li>
})}
            </ul>
        )}
    </div>
  )
}

export default DataFetcher