import axios from "axios";
import { useEffect, useState } from "react";


function App() {
  const [userData, setUserData] = useState([])

  useEffect(()=>{

    axios("https://jsonplaceholder.typicode.com//users").then((alrafi)=>{
      setUserData(alrafi.data)
    })
  },[])

  
  
  
  
  return (
    <>
    {
    userData.map((item)=>(
      
    <div key={item.id} className="m-2 w-60 h-40 bg-amber-200 p-6">
      <p>{item.id}.</p>
      <h2>{item.name}</h2>
      <h2>{item.username}</h2>
      <h2>{item.email}</h2>
      <h2>{item.website}</h2>
    </div>
      
    ))

    }

    </>
  )
}

export default App
