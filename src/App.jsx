import { useEffect, useState } from "react"
import Shofiul from "./components/Shofiul/Shofiul"


function App() {

  const [data, setData] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(response => response.json())
      .then(json => setData(json))

  }, [])


  return (
    <>
      {
        data.map((item)=>(
          <Shofiul items={item}></Shofiul>

        ))

      }

    </>
  )
}

export default App
