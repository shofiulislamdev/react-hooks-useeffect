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
      <div className="parents">
        {
          data.slice(0, 8).map((item) => (
            <Shofiul key={item.id} items={item}></Shofiul>

          ))

        }
      </div>

    </>
  )
}

export default App
